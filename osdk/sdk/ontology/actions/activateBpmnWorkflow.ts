import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateBpmnWorkflow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskCount: {
      displayName: 'TaskCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowName: {
      displayName: 'WorkflowName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowVersion: {
      displayName: 'WorkflowVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a BPMN workflow definition to govern robot control sequences.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowName: ActionParam.PrimitiveType<'string'>;

    readonly workflowVersion: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a BPMN workflow definition to govern robot control sequences.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateBpmnWorkflow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateBpmnWorkflow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a BPMN workflow definition to govern robot control sequences.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} taskCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowName
 * @param {ActionParam.PrimitiveType<"string">} workflowVersion
 */
export interface activateBpmnWorkflow extends ActionDefinition<activateBpmnWorkflow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateBpmnWorkflow';
    description: 'Activates a BPMN workflow definition to govern robot control sequences.';
    displayName: 'Activate BPMN Workflow';
    modifiedEntities: {
      BpmnWorkflow: {
        created: true;
        modified: false;
      };
    };
    parameters: activateBpmnWorkflow.ParamsDefinition;
    rid: 'ri.action.activate-bpmn-workflow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-bpmn-workflow';

    signatures: activateBpmnWorkflow.Signatures;
  };
  apiName: 'activateBpmnWorkflow';
  type: 'action';
  unsanitizedApiName: 'activate-bpmn-workflow';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateBpmnWorkflow: activateBpmnWorkflow = {
  apiName: 'activateBpmnWorkflow',
  type: 'action',
  unsanitizedApiName: 'activate-bpmn-workflow',
  osdkMetadata: $osdkMetadata,
};
