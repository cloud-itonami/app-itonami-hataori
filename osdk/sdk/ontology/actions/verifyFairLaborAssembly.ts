import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFairLaborAssembly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyDate: {
      displayName: 'AssemblyDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    fairLaborVerified: {
      displayName: 'FairLaborVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    needleDetectResult: {
      displayName: 'NeedleDetectResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stitchCount: {
      displayName: 'StitchCount';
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
  };

  /**
   * Verify fair-labor provenance for a garment assembly record against operator wage compliance.
   */
  export interface Params {
    readonly assemblyDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairLaborVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly needleDetectResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly stitchCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify fair-labor provenance for a garment assembly record against operator wage compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFairLaborAssembly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFairLaborAssembly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify fair-labor provenance for a garment assembly record against operator wage compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assemblyDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} fairLaborVerified
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [needleDetectResult]
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"integer">} stitchCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyFairLaborAssembly extends ActionDefinition<verifyFairLaborAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFairLaborAssembly';
    description: 'Verify fair-labor provenance for a garment assembly record against operator wage compliance.';
    displayName: 'Verify Fair Labor Assembly';
    modifiedEntities: {
      GarmentAssemblyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFairLaborAssembly.ParamsDefinition;
    rid: 'ri.action.verify-fair-labor-assembly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-fair-labor-assembly';

    signatures: verifyFairLaborAssembly.Signatures;
  };
  apiName: 'verifyFairLaborAssembly';
  type: 'action';
  unsanitizedApiName: 'verify-fair-labor-assembly';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFairLaborAssembly: verifyFairLaborAssembly = {
  apiName: 'verifyFairLaborAssembly',
  type: 'action',
  unsanitizedApiName: 'verify-fair-labor-assembly',
  osdkMetadata: $osdkMetadata,
};
