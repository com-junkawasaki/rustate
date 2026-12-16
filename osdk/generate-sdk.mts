import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { generateClientSdkVersionTwoPointZero } from "@osdk/generator";
import { OntologyIrToFullMetadataConverter } from "@osdk/generator-converters.ontologyir";
import {
  ONTOLOGY_API_NAME,
  ONTOLOGY_DISPLAY_NAME,
  ONTOLOGY_RID,
  ONTOLOGY_SUMMARY,
  SDK_PACKAGE_NAME,
} from "./constants.mts";

type OntologyIr = Parameters<typeof OntologyIrToFullMetadataConverter.getFullMetadataFromIr>[0];

function mergeImportedIntoOntologyIr(raw: { ontology: OntologyIr; importedOntology?: Partial<OntologyIr> }): OntologyIr {
  const ont = structuredClone(raw.ontology);
  const imp = raw.importedOntology;
  if (!imp) return ont;
  return {
    ...ont,
    objectTypes: { ...(imp.objectTypes ?? {}), ...(ont.objectTypes ?? {}) },
    interfaceTypes: { ...(imp.interfaceTypes ?? {}), ...(ont.interfaceTypes ?? {}) },
    sharedPropertyTypes: { ...(imp.sharedPropertyTypes ?? {}), ...(ont.sharedPropertyTypes ?? {}) },
    linkTypes: { ...(imp.linkTypes ?? {}), ...(ont.linkTypes ?? {}) },
    actionTypes: { ...(imp.actionTypes ?? {}), ...(ont.actionTypes ?? {}) },
  };
}

const osdkDir = import.meta.dirname;
const writeMode = process.argv.includes("--write");
const makerEntry = join(osdkDir, "node_modules", "@osdk", "maker", "bin", "maker.mjs");
const nodeMajor = Number(process.versions.node.split(".")[0]);

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map((item) => canonicalize(item));
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const prop = (value as Record<string, unknown>)[key];
      if (prop !== undefined) out[key] = canonicalize(prop);
    }
    return out;
  }
  return value;
}

async function generateInto(directory: string) {
  const ontologyPath = join(directory, "ontology.json");
  const nodeArgs = nodeMajor < 24 ? ["--experimental-strip-types", "--no-warnings", makerEntry] : [makerEntry];
  execFileSync(process.execPath, [...nodeArgs, "-i", join(osdkDir, "ontology.mts"), "-o", ontologyPath], {
    cwd: directory,
    stdio: "inherit",
  });

  const rawOntologyJson = await readFile(ontologyPath, "utf8");
  const parsedRaw = JSON.parse(rawOntologyJson) as { ontology: OntologyIr; importedOntology?: Partial<OntologyIr> };
  const mergedIr = mergeImportedIntoOntologyIr(parsedRaw);
  const metadata = OntologyIrToFullMetadataConverter.getFullMetadataFromIr(mergedIr);
  metadata.ontology = {
    ...metadata.ontology,
    rid: ONTOLOGY_RID,
    apiName: ONTOLOGY_API_NAME,
    displayName: ONTOLOGY_DISPLAY_NAME,
    description: ONTOLOGY_SUMMARY,
  };

  const metadataJson = `${JSON.stringify(canonicalize(metadata), null, 2)}\n`;
  const sdkDir = join(directory, "sdk");

  await generateClientSdkVersionTwoPointZero(
    metadata,
    SDK_PACKAGE_NAME,
    {
      async mkdir(dirPath, options) {
        await mkdir(dirPath, options);
      },
      readdir,
      writeFile,
    },
    sdkDir,
    "module",
  );

  return { rawOntologyJson, metadataJson, sdkDir };
}

async function listFiles(directory: string) {
  const entries = (await readdir(directory, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const relDir = entry.parentPath.slice(directory.length).replace(/^\/+/, "");
      return (relDir ? join(relDir, entry.name) : entry.name).replaceAll("\\", "/");
    })
    .filter((rel) => rel !== "dist" && !rel.startsWith("dist/"))
    .sort();
  return Promise.all(entries.map(async (rel) => ({ path: rel, bytes: await readFile(join(directory, rel)) })));
}

function digestFiles(files: Array<{ path: string; bytes: Buffer }>): string {
  const hash = createHash("sha256");
  for (const { path, bytes } of [...files].sort((a, b) => a.path.localeCompare(b.path))) {
    hash.update(`sdk/${path}\0${bytes.length}\0`).update(bytes);
  }
  return hash.digest("hex");
}

const workRoot = await mkdtemp(join(tmpdir(), "itonami-osdk-gen-"));
const firstDir = join(workRoot, "first");
const secondDir = join(workRoot, "second");
await mkdir(firstDir, { recursive: true });
await mkdir(secondDir, { recursive: true });

try {
  const first = await generateInto(firstDir);
  const second = await generateInto(secondDir);
  const firstFiles = await listFiles(first.sdkDir);
  const secondFiles = await listFiles(second.sdkDir);
  const firstTreeSha = digestFiles(firstFiles);
  const secondTreeSha = digestFiles(secondFiles);
  if (
    first.rawOntologyJson !== second.rawOntologyJson ||
    first.metadataJson !== second.metadataJson ||
    firstTreeSha !== secondTreeSha
  ) {
    throw new Error("Non-deterministic OSDK generation output detected");
  }

  const ontologySha256 = createHash("sha256").update(first.rawOntologyJson, "utf8").digest("hex");
  const ontologyMetadataSha256 = createHash("sha256").update(first.metadataJson, "utf8").digest("hex");
  const sdkManifestJson = `${JSON.stringify(
    {
      ontologyRid: ONTOLOGY_RID,
      ontologyApiName: ONTOLOGY_API_NAME,
      ontologySha256,
      ontologyMetadataSha256,
      sdkTreeSha256: firstTreeSha,
      fileCount: firstFiles.length,
      files: firstFiles.map(({ path, bytes }) => ({
        path: `sdk/${path}`,
        sha256: createHash("sha256").update(bytes).digest("hex"),
      })),
    },
    null,
    2,
  )}\n`;

  const targetOnt = join(osdkDir, "ontology.json");
  const targetMeta = join(osdkDir, "ontology-metadata.json");
  const targetManifest = join(osdkDir, "sdk-manifest.json");
  const targetSdk = join(osdkDir, "sdk");

  if (writeMode) {
    await writeFile(targetOnt, first.rawOntologyJson, "utf8");
    await writeFile(targetMeta, first.metadataJson, "utf8");
    await writeFile(targetManifest, sdkManifestJson, "utf8");
    await rm(targetSdk, { recursive: true, force: true });
    await cp(first.sdkDir, targetSdk, { recursive: true });
    console.log(`Generated ${firstFiles.length} SDK files + ontology.json + ontology-metadata.json + sdk-manifest.json`);
  } else {
    const curOnt = await readFile(targetOnt, "utf8").catch(() => undefined);
    const curMeta = await readFile(targetMeta, "utf8").catch(() => undefined);
    const curManifest = await readFile(targetManifest, "utf8").catch(() => undefined);
    if (curOnt !== first.rawOntologyJson || curMeta !== first.metadataJson || curManifest !== sdkManifestJson) {
      throw new Error("Checked-in OSDK artifacts differ from Maker/Generator output");
    }
    const curFiles = await listFiles(targetSdk).catch(() => []);
    if (digestFiles(curFiles) !== firstTreeSha) {
      throw new Error("Checked-in osdk/sdk differs from generated SDK tree");
    }
    console.log(`Verified ${curFiles.length} SDK files + ontology.json byte-for-byte (${ontologySha256})`);
  }
} finally {
  await rm(workRoot, { recursive: true, force: true });
}
