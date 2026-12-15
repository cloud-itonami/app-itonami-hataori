import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCuttingPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cutQuantity: {
      displayName: 'CutQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cuttingDate: {
      displayName: 'CuttingDate';
      multiplicity: false;
      nullable: true;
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
    fabricType: {
      displayName: 'FabricType';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    markerEfficiencyPercent: {
      displayName: 'MarkerEfficiencyPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Approve a fabric cutting plan after marker efficiency and cut quantity validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cutQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly cuttingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabricType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly markerEfficiencyPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a fabric cutting plan after marker efficiency and cut quantity validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCuttingPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCuttingPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a fabric cutting plan after marker efficiency and cut quantity validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cutQuantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [cuttingDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fabricType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} markerEfficiencyPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCuttingPlan extends ActionDefinition<approveCuttingPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCuttingPlan';
    description: 'Approve a fabric cutting plan after marker efficiency and cut quantity validation.';
    displayName: 'Approve Cutting Plan';
    modifiedEntities: {
      FabricCuttingPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCuttingPlan.ParamsDefinition;
    rid: 'ri.action.approve-cutting-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-cutting-plan';

    signatures: approveCuttingPlan.Signatures;
  };
  apiName: 'approveCuttingPlan';
  type: 'action';
  unsanitizedApiName: 'approve-cutting-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCuttingPlan: approveCuttingPlan = {
  apiName: 'approveCuttingPlan',
  type: 'action',
  unsanitizedApiName: 'approve-cutting-plan',
  osdkMetadata: $osdkMetadata,
};
