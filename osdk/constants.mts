export const REPO_FULL_NAME = "cloud-itonami/app-itonami-robot" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-robot-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamirobotops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRobot" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Robot Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami robotic control platform, modelling robot units, BPMN workflows, MCP components, control sessions, telemetry streams, and Kotoba S-form registries with Palantir OSDK" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiRobotOpsToRepositoryAnchor",
    "fromObject": "RobotUnit",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiRobotOpsToCanonicalParent",
    "fromObject": "RobotUnit",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-robot-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RobotUnit": "entityId",
  "BpmnWorkflow": "entityId",
  "McpComponent": "entityId",
  "ControlSession": "entityId",
  "TelemetryStream": "entityId",
  "KotobaRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "commission-robot-unit": {
    "objectType": "RobotUnit",
    "primaryKey": "entityId"
  },
  "activate-bpmn-workflow": {
    "objectType": "BpmnWorkflow",
    "primaryKey": "entityId"
  },
  "deploy-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "entityId"
  },
  "start-control-session": {
    "objectType": "ControlSession",
    "primaryKey": "entityId"
  },
  "pause-telemetry-stream": {
    "objectType": "TelemetryStream",
    "primaryKey": "entityId"
  },
  "validate-kotoba-registry": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
