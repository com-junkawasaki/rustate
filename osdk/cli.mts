import { ACTION_BINDINGS, type ActionApiName } from "./constants.mts";
import { computeValidationDigest, createDomainOsdkRuntime, getSchemaSummary } from "./runtime.mts";

const cmd = process.argv[2] ?? "inspect";
const runtime = createDomainOsdkRuntime();

if (cmd === "inspect" || cmd === "summary") {
  console.log(JSON.stringify({ ok: true, command: cmd, schema: getSchemaSummary() }, null, 2));
} else if (cmd === "validate") {
  const firstAction = Object.keys(ACTION_BINDINGS)[0] as ActionApiName;
  const binding = ACTION_BINDINGS[firstAction];
  const basePayload: Record<string, unknown> = {
    [binding.primaryKey]: `validate-${Date.now()}`,
    egressPermitted: false,
    executionMode: "VALIDATE_ONLY",
    governanceStatus: "admitted",
    createdAt: new Date().toISOString(),
  };
  basePayload.validationDigest = computeValidationDigest(basePayload);
  const dryRun = runtime.executeAction(firstAction, "VALIDATE_ONLY", basePayload);
  if (!dryRun.ok) {
    console.error(JSON.stringify(dryRun, null, 2));
    process.exit(1);
  }
  console.log(JSON.stringify({ ok: true, command: "validate", dryRun }, null, 2));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
