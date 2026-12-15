export const REPO_FULL_NAME = "cloud-itonami/app-itonami-robot" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-robot-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamirobotops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRobot" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Robot Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Itonami robotic units, their control sessions, telemetry streams, and MCP component deployments across the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ControlSession": "entityId",
  "TelemetryStream": "entityId",
  "McpComponent": "entityId",
  "KotobaRegistry": "entityId",
  "BpmnWorkflow": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "commission-robot-unit": {
    "objectType": "RobotUnit",
    "primaryKey": "entityId"
  },
  "start-control-session": {
    "objectType": "ControlSession",
    "primaryKey": "entityId"
  },
  "deploy-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "entityId"
  },
  "validate-kotoba-registry": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  },
  "activate-bpmn-workflow": {
    "objectType": "BpmnWorkflow",
    "primaryKey": "entityId"
  },
  "pause-telemetry-stream": {
    "objectType": "TelemetryStream",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
