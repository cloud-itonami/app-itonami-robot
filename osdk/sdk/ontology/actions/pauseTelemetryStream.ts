import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pauseTelemetryStream {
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
    isStreaming: {
      displayName: 'IsStreaming';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEmittedAt: {
      displayName: 'LastEmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    samplingRateHz: {
      displayName: 'SamplingRateHz';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    streamType: {
      displayName: 'StreamType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Pauses an active telemetry stream, halting data emission from the robot unit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStreaming?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEmittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly payloadSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly samplingRateHz: ActionParam.PrimitiveType<'integer'>;

    readonly streamType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pauses an active telemetry stream, halting data emission from the robot unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pauseTelemetryStream.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pauseTelemetryStream.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pauses an active telemetry stream, halting data emission from the robot unit.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isStreaming]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEmittedAt
 * @param {ActionParam.PrimitiveType<"integer">} [payloadSizeBytes]
 * @param {ActionParam.PrimitiveType<"integer">} samplingRateHz
 * @param {ActionParam.PrimitiveType<"string">} streamType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pauseTelemetryStream extends ActionDefinition<pauseTelemetryStream.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pauseTelemetryStream';
    description: 'Pauses an active telemetry stream, halting data emission from the robot unit.';
    displayName: 'Pause Telemetry Stream';
    modifiedEntities: {
      TelemetryStream: {
        created: true;
        modified: false;
      };
    };
    parameters: pauseTelemetryStream.ParamsDefinition;
    rid: 'ri.action.pause-telemetry-stream';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pause-telemetry-stream';

    signatures: pauseTelemetryStream.Signatures;
  };
  apiName: 'pauseTelemetryStream';
  type: 'action';
  unsanitizedApiName: 'pause-telemetry-stream';
  osdkMetadata: typeof $osdkMetadata;
}

export const pauseTelemetryStream: pauseTelemetryStream = {
  apiName: 'pauseTelemetryStream',
  type: 'action',
  unsanitizedApiName: 'pause-telemetry-stream',
  osdkMetadata: $osdkMetadata,
};
