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

export const objRobotUnit = defineObject({
  apiName: "RobotUnit",
  displayName: "Robot Unit",
  pluralDisplayName: "Robot Units",
  description: "A physical or simulated robotic unit managed by the Itonami platform, tracked through its commissioning lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitDesignation: str(),
    commissionedAt: ts(),
    batteryLevelPercent: dbl(),
    firmwareVersion: str(),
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

export const objBpmnWorkflow = defineObject({
  apiName: "BpmnWorkflow",
  displayName: "BPMN Workflow",
  pluralDisplayName: "BPMN Workflows",
  description: "A BPMN-defined control workflow that orchestrates robot behaviour sequences.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    activatedAt: ts(),
    isActive: bool(),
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

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component deployed to extend robot capabilities via WASM/Kotoba modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    deployedAt: ts(),
    isDeployed: bool(),
    kotobaModuleCount: int(),
    packageVersion: str(),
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

export const objControlSession = defineObject({
  apiName: "ControlSession",
  displayName: "Control Session",
  pluralDisplayName: "Control Sessions",
  description: "An active control session binding an operator to a robot unit for real-time command execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    startedAt: ts(),
    isActive: bool(),
    commandCount: int(),
    latencyMs: dbl(),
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

export const objTelemetryStream = defineObject({
  apiName: "TelemetryStream",
  displayName: "Telemetry Stream",
  pluralDisplayName: "Telemetry Streams",
  description: "A real-time telemetry data stream emitted by a robot unit for monitoring and diagnostics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    streamName: str(),
    startedAt: ts(),
    isPaused: bool(),
    dataPointCount: int(),
    samplingRateHz: dbl(),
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

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "A registry of Kotoba S-form definitions used for robot control logic and validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryName: str(),
    validatedAt: ts(),
    isValidated: bool(),
    conceptCount: int(),
    registryDigest: str(),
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

export const linkRobotUnitBpmnWorkflow = defineLink({
  apiName: "robotUnitBpmnWorkflow",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "assignedWorkflows",
      displayName: "assignedWorkflows",
      pluralDisplayName: "assignedWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnWorkflow,
    metadata: {
      apiName: "operatingUnit",
      displayName: "operatingUnit",
      pluralDisplayName: "operatingUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBpmnWorkflowControlSession = defineLink({
  apiName: "bpmnWorkflowControlSession",
  one: {
    object: objBpmnWorkflow,
    metadata: {
      apiName: "activeSessions",
      displayName: "activeSessions",
      pluralDisplayName: "activeSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlSession,
    metadata: {
      apiName: "drivingWorkflow",
      displayName: "drivingWorkflow",
      pluralDisplayName: "drivingWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotUnitTelemetryStream = defineLink({
  apiName: "robotUnitTelemetryStream",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "emittedStreams",
      displayName: "emittedStreams",
      pluralDisplayName: "emittedStreams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryStream,
    metadata: {
      apiName: "sourceUnit",
      displayName: "sourceUnit",
      pluralDisplayName: "sourceUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMcpComponentRobotUnit = defineLink({
  apiName: "mcpComponentRobotUnit",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "deployedUnits",
      displayName: "deployedUnits",
      pluralDisplayName: "deployedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotUnit,
    metadata: {
      apiName: "hostUnit",
      displayName: "hostUnit",
      pluralDisplayName: "hostUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaRegistryBpmnWorkflow = defineLink({
  apiName: "kotobaRegistryBpmnWorkflow",
  one: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "governedWorkflows",
      displayName: "governedWorkflows",
      pluralDisplayName: "governedWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnWorkflow,
    metadata: {
      apiName: "validatingRegistry",
      displayName: "validatingRegistry",
      pluralDisplayName: "validatingRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiRobotOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiRobotOpsGovernedRecords",
      displayName: "itonamiRobotOpsGovernedRecords",
      pluralDisplayName: "itonamiRobotOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotUnit,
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
  apiName: "itonamiRobotOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiRobotOpsDomainItems",
      displayName: "itonamiRobotOpsDomainItems",
      pluralDisplayName: "itonamiRobotOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotUnit,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCommissionRobotUnit = defineCreateObjectAction({
  objectType: objRobotUnit,
  apiName: "commission-robot-unit",
  displayName: "Commission Robot Unit",
  description: "Commission a new robot unit, setting its initial egress posture and firmware baseline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitDesignation: reqStr(),
    commissionedAt: reqTs(),
    batteryLevelPercent: reqDbl(),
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
  description: "Activate a BPMN workflow after validation digest verification, transitioning it to active state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    activatedAt: reqTs(),
    isActive: reqBool(),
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
  description: "Deploy an MCP component to a target robot unit, bundling Kotoba S-form modules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    deployedAt: reqTs(),
    isDeployed: reqBool(),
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
  description: "Initiate a new control session binding an operator to a robot unit for real-time command execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    startedAt: reqTs(),
    isActive: reqBool(),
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
  description: "Pause an active telemetry stream to reduce data load or for diagnostic investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    streamName: reqStr(),
    startedAt: reqTs(),
    isPaused: reqBool(),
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
  description: "Run validation against the Kotoba S-form registry, computing the validation digest for admission control.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryName: reqStr(),
    validatedAt: reqTs(),
    isValidated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
