<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/rustate — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-rustate-v1`
- **Display Name**: RuState State Machine Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rustateStateMachineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rustateStateMachineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `StateMachineDefinition` (PK: `entityId`) — A RuState state machine definition containing states, transitions, and configuration metadata.
- `StateNode` (PK: `entityId`) — An individual state within a state machine, potentially nested under a parent state.
- `TransitionRule` (PK: `entityId`) — A transition connecting two states, optionally guarded by a condition.
- `ActorInstance` (PK: `entityId`) — A running actor that executes a state machine, managing its own context and lifecycle.
- `EditorSession` (PK: `entityId`) — A WASM-based visual editor session for designing and visualizing state machines.
- `AgentBehavior` (PK: `entityId`) — An agent application built on RuState that defines autonomous behavior logic.
