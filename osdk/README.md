<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-robot — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-robot-v1`
- **Display Name**: Itonami Robot Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiRobotOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiRobotOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RobotUnit` (PK: `entityId`) — A physical or simulated robotic unit managed by the Itonami platform, tracked through its commissioning lifecycle.
- `BpmnWorkflow` (PK: `entityId`) — A BPMN-defined control workflow that orchestrates robot behaviour sequences.
- `McpComponent` (PK: `entityId`) — A Model Context Protocol component deployed to extend robot capabilities via WASM/Kotoba modules.
- `ControlSession` (PK: `entityId`) — An active control session binding an operator to a robot unit for real-time command execution.
- `TelemetryStream` (PK: `entityId`) — A real-time telemetry data stream emitted by a robot unit for monitoring and diagnostics.
- `KotobaRegistry` (PK: `entityId`) — A registry of Kotoba S-form definitions used for robot control logic and validation.
