import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-robot under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRobotUnit = defineObject({
  apiName: "RobotUnit",
  displayName: "Robot Unit",
  pluralDisplayName: "Robot Units",
  description: "A physical or virtual robotic unit managed by the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitModel: str(),
    serialNumber: str(),
    deploymentZone: str(),
    isOperational: bool(),
    commissionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objControlSession = defineObject({
  apiName: "ControlSession",
  displayName: "Control Session",
  pluralDisplayName: "Control Sessions",
  description: "An active or historical remote-control session bound to a robot unit via BPMN workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    sessionState: str(),
    startedAt: ts(),
    endedAt: ts(),
    durationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryStream = defineObject({
  apiName: "TelemetryStream",
  displayName: "Telemetry Stream",
  pluralDisplayName: "Telemetry Streams",
  description: "A real-time or batched telemetry data stream emitted by a robot unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    streamType: str(),
    samplingRateHz: int(),
    lastEmittedAt: ts(),
    isStreaming: bool(),
    payloadSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component deployed within the robot-mcp-component appview for WASM-based robot control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    kotobaVersion: str(),
    wasmTarget: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "A registry entry mapping Kotoba S-form definitions to their compiled artifacts and test coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryKey: str(),
    specVersion: str(),
    testCoveragePercent: dbl(),
    lastValidatedAt: ts(),
    isValidated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnWorkflow = defineObject({
  apiName: "BpmnWorkflow",
  displayName: "BPMN Workflow",
  pluralDisplayName: "BPMN Workflows",
  description: "A Business Process Model and Notation workflow definition governing robot control sequences.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    workflowVersion: str(),
    taskCount: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRobotUnitHasControlSession = defineLink({
  apiName: "robotUnitHasControlSession",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "controlSessions",
      displayName: "controlSessions",
      pluralDisplayName: "controlSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlSession,
    metadata: {
      apiName: "robotUnit",
      displayName: "robotUnit",
      pluralDisplayName: "robotUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotUnitEmitsTelemetry = defineLink({
  apiName: "robotUnitEmitsTelemetry",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "telemetryStreams",
      displayName: "telemetryStreams",
      pluralDisplayName: "telemetryStreams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryStream,
    metadata: {
      apiName: "robotUnit",
      displayName: "robotUnit",
      pluralDisplayName: "robotUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkControlSessionExecutesWorkflow = defineLink({
  apiName: "controlSessionExecutesWorkflow",
  one: {
    object: objControlSession,
    metadata: {
      apiName: "executedWorkflows",
      displayName: "executedWorkflows",
      pluralDisplayName: "executedWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnWorkflow,
    metadata: {
      apiName: "controlSession",
      displayName: "controlSession",
      pluralDisplayName: "controlSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMcpComponentRegistersInKotoba = defineLink({
  apiName: "mcpComponentRegistersInKotoba",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "mcpComponent",
      displayName: "mcpComponent",
      pluralDisplayName: "mcpComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBpmnWorkflowDrivesRobotUnit = defineLink({
  apiName: "bpmnWorkflowDrivesRobotUnit",
  one: {
    object: objBpmnWorkflow,
    metadata: {
      apiName: "drivenRobotUnits",
      displayName: "drivenRobotUnits",
      pluralDisplayName: "drivenRobotUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotUnit,
    metadata: {
      apiName: "bpmnWorkflow",
      displayName: "bpmnWorkflow",
      pluralDisplayName: "bpmnWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCommissionRobotUnit = defineCreateObjectAction({
  objectType: objRobotUnit,
  apiName: "commission-robot-unit",
  displayName: "Commission Robot Unit",
  description: "Registers a new robot unit into the ontology, setting its operational status and commissioning timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitModel: reqStr(),
    serialNumber: reqStr(),
    deploymentZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartControlSession = defineCreateObjectAction({
  objectType: objControlSession,
  apiName: "start-control-session",
  displayName: "Start Control Session",
  description: "Initiates a new control session for a robot unit, binding it to an operator and BPMN workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    sessionState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMcpComponent = defineCreateObjectAction({
  objectType: objMcpComponent,
  apiName: "deploy-mcp-component",
  displayName: "Deploy MCP Component",
  description: "Deploys a WASM-compiled MCP component into the robot-mcp-component appview environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    kotobaVersion: reqStr(),
    wasmTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaRegistry = defineCreateObjectAction({
  objectType: objKotobaRegistry,
  apiName: "validate-kotoba-registry",
  displayName: "Validate Kotoba Registry",
  description: "Runs validation checks on a Kotoba S-form registry entry and updates its validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryKey: reqStr(),
    specVersion: reqStr(),
    testCoveragePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateBpmnWorkflow = defineCreateObjectAction({
  objectType: objBpmnWorkflow,
  apiName: "activate-bpmn-workflow",
  displayName: "Activate BPMN Workflow",
  description: "Activates a BPMN workflow definition to govern robot control sequences.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    workflowVersion: reqStr(),
    taskCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPauseTelemetryStream = defineCreateObjectAction({
  objectType: objTelemetryStream,
  apiName: "pause-telemetry-stream",
  displayName: "Pause Telemetry Stream",
  description: "Pauses an active telemetry stream, halting data emission from the robot unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    streamType: reqStr(),
    samplingRateHz: reqInt(),
    lastEmittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
