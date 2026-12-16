import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStateMachineDefinition = defineObject({
  apiName: "StateMachineDefinition",
  displayName: "State Machine Definition",
  pluralDisplayName: "State Machine Definitions",
  description: "A RuState state machine definition containing states, transitions, and configuration metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineName: str(),
    initialState: str(),
    isHierarchical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStateNode = defineObject({
  apiName: "StateNode",
  displayName: "State Node",
  pluralDisplayName: "State Nodes",
  description: "An individual state within a state machine, potentially nested under a parent state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateName: str(),
    depth: int(),
    isFinal: bool(),
    isCompound: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransitionRule = defineObject({
  apiName: "TransitionRule",
  displayName: "Transition Rule",
  pluralDisplayName: "Transition Rules",
  description: "A transition connecting two states, optionally guarded by a condition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    triggerEvent: str(),
    guardExpression: str(),
    priority: int(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorInstance = defineObject({
  apiName: "ActorInstance",
  displayName: "Actor Instance",
  pluralDisplayName: "Actor Instances",
  description: "A running actor that executes a state machine, managing its own context and lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    currentState: str(),
    spawnCount: int(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorSession = defineObject({
  apiName: "EditorSession",
  displayName: "Editor Session",
  pluralDisplayName: "Editor Sessions",
  description: "A WASM-based visual editor session for designing and visualizing state machines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionName: str(),
    canvasZoom: dbl(),
    isDirty: bool(),
    lastSavedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentBehavior = defineObject({
  apiName: "AgentBehavior",
  displayName: "Agent Behavior",
  pluralDisplayName: "Agent Behaviors",
  description: "An agent application built on RuState that defines autonomous behavior logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    eventForwardingEnabled: bool(),
    contextShared: bool(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsStateNode = defineLink({
  apiName: "containsStateNode",
  one: {
    object: objStateMachineDefinition,
    metadata: {
      apiName: "stateNodes",
      displayName: "stateNodes",
      pluralDisplayName: "stateNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStateNode,
    metadata: {
      apiName: "parentMachine",
      displayName: "parentMachine",
      pluralDisplayName: "parentMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDefinesTransition = defineLink({
  apiName: "definesTransition",
  one: {
    object: objStateNode,
    metadata: {
      apiName: "outgoingTransitions",
      displayName: "outgoingTransitions",
      pluralDisplayName: "outgoingTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransitionRule,
    metadata: {
      apiName: "sourceState",
      displayName: "sourceState",
      pluralDisplayName: "sourceState",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutesMachine = defineLink({
  apiName: "executesMachine",
  one: {
    object: objActorInstance,
    metadata: {
      apiName: "actorInstances",
      displayName: "actorInstances",
      pluralDisplayName: "actorInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStateMachineDefinition,
    metadata: {
      apiName: "executedMachine",
      displayName: "executedMachine",
      pluralDisplayName: "executedMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEditsMachine = defineLink({
  apiName: "editsMachine",
  one: {
    object: objEditorSession,
    metadata: {
      apiName: "editorSessions",
      displayName: "editorSessions",
      pluralDisplayName: "editorSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStateMachineDefinition,
    metadata: {
      apiName: "editedMachine",
      displayName: "editedMachine",
      pluralDisplayName: "editedMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsAgentBehavior = defineLink({
  apiName: "hostsAgentBehavior",
  one: {
    object: objActorInstance,
    metadata: {
      apiName: "actorInstancesViaHostsAgentBehavior",
      displayName: "actorInstancesViaHostsAgentBehavior",
      pluralDisplayName: "actorInstancesViaHostsAgentBehavior",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentBehavior,
    metadata: {
      apiName: "hostedBehavior",
      displayName: "hostedBehavior",
      pluralDisplayName: "hostedBehavior",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "rustateStateMachineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "rustateStateMachineGovernedRecords",
      displayName: "rustateStateMachineGovernedRecords",
      pluralDisplayName: "rustateStateMachineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStateMachineDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "rustateStateMachineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "rustateStateMachineDomainItems",
      displayName: "rustateStateMachineDomainItems",
      pluralDisplayName: "rustateStateMachineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStateMachineDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateStateMachine = defineCreateObjectAction({
  objectType: objStateMachineDefinition,
  apiName: "create-state-machine",
  displayName: "Create State Machine",
  description: "Create a new RuState state machine definition with initial state and configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    machineName: reqStr(),
    initialState: reqStr(),
    isHierarchical: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddStateNode = defineCreateObjectAction({
  objectType: objStateNode,
  apiName: "add-state-node",
  displayName: "Add State Node",
  description: "Add a new state node to an existing state machine definition, optionally nested.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stateName: reqStr(),
    depth: reqInt(),
    isFinal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineTransition = defineCreateObjectAction({
  objectType: objTransitionRule,
  apiName: "define-transition",
  displayName: "Define Transition",
  description: "Create a transition rule between two states with optional guard condition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    triggerEvent: reqStr(),
    guardExpression: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSpawnActor = defineCreateObjectAction({
  objectType: objActorInstance,
  apiName: "spawn-actor",
  displayName: "Spawn Actor",
  description: "Spawn a new actor instance to execute a state machine definition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    currentState: reqStr(),
    spawnCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAgent = defineCreateObjectAction({
  objectType: objAgentBehavior,
  apiName: "deploy-agent",
  displayName: "Deploy Agent",
  description: "Deploy an agent behavior configuration to a running RuState runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentName: reqStr(),
    eventForwardingEnabled: reqBool(),
    contextShared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
