export const REPO_FULL_NAME = "com-junkawasaki/rustate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-rustate-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.rustatestatemachine" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiRustate" as const;
export const ONTOLOGY_DISPLAY_NAME = "RuState State Machine Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for modeling RuState state machines, actors, transitions, guards, and the editor/agent ecosystem built on Rust." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "rustateStateMachineToRepositoryAnchor",
    "fromObject": "StateMachineDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "rustateStateMachineToCanonicalParent",
    "fromObject": "StateMachineDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/rustate-state-machine-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StateMachineDefinition": "entityId",
  "StateNode": "entityId",
  "TransitionRule": "entityId",
  "ActorInstance": "entityId",
  "EditorSession": "entityId",
  "AgentBehavior": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-state-machine": {
    "objectType": "StateMachineDefinition",
    "primaryKey": "entityId"
  },
  "add-state-node": {
    "objectType": "StateNode",
    "primaryKey": "entityId"
  },
  "define-transition": {
    "objectType": "TransitionRule",
    "primaryKey": "entityId"
  },
  "spawn-actor": {
    "objectType": "ActorInstance",
    "primaryKey": "entityId"
  },
  "deploy-agent": {
    "objectType": "AgentBehavior",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
