import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchPackedLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchReady: {
      displayName: 'DispatchReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    fairLaborLabelApplied: {
      displayName: 'FairLaborLabelApplied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    packingDate: {
      displayName: 'PackingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    packQuantity: {
      displayName: 'PackQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pressMethod: {
      displayName: 'PressMethod';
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
   * Mark a finishing and packing record as dispatch-ready after fair-labor label verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairLaborLabelApplied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly packingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly packQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly pressMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a finishing and packing record as dispatch-ready after fair-labor label verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchPackedLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchPackedLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a finishing and packing record as dispatch-ready after fair-labor label verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dispatchReady]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fairLaborLabelApplied]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} packingDate
 * @param {ActionParam.PrimitiveType<"integer">} packQuantity
 * @param {ActionParam.PrimitiveType<"string">} pressMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchPackedLot extends ActionDefinition<dispatchPackedLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchPackedLot';
    description: 'Mark a finishing and packing record as dispatch-ready after fair-labor label verification.';
    displayName: 'Dispatch Packed Lot';
    modifiedEntities: {
      FinishingPackingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchPackedLot.ParamsDefinition;
    rid: 'ri.action.dispatch-packed-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-packed-lot';

    signatures: dispatchPackedLot.Signatures;
  };
  apiName: 'dispatchPackedLot';
  type: 'action';
  unsanitizedApiName: 'dispatch-packed-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchPackedLot: dispatchPackedLot = {
  apiName: 'dispatchPackedLot',
  type: 'action',
  unsanitizedApiName: 'dispatch-packed-lot',
  osdkMetadata: $osdkMetadata,
};
