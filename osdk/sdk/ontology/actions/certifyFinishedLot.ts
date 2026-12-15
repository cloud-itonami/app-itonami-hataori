import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyFinishedLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationDate: {
      displayName: 'AttestationDate';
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
    fairLaborProvenanceScore: {
      displayName: 'FairLaborProvenanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotIdentifier: {
      displayName: 'LotIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalUnits: {
      displayName: 'TotalUnits';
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
   * Issue a fair-labor certification for a finished lot when provenance score exceeds gate G9 threshold.
   */
  export interface Params {
    readonly attestationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairLaborProvenanceScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly totalUnits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a fair-labor certification for a finished lot when provenance score exceeds gate G9 threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyFinishedLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyFinishedLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a fair-labor certification for a finished lot when provenance score exceeds gate G9 threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fairLaborProvenanceScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} lotIdentifier
 * @param {ActionParam.PrimitiveType<"integer">} totalUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyFinishedLot extends ActionDefinition<certifyFinishedLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyFinishedLot';
    description: 'Issue a fair-labor certification for a finished lot when provenance score exceeds gate G9 threshold.';
    displayName: 'Certify Finished Lot';
    modifiedEntities: {
      FinishedLotAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyFinishedLot.ParamsDefinition;
    rid: 'ri.action.certify-finished-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-finished-lot';

    signatures: certifyFinishedLot.Signatures;
  };
  apiName: 'certifyFinishedLot';
  type: 'action';
  unsanitizedApiName: 'certify-finished-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyFinishedLot: certifyFinishedLot = {
  apiName: 'certifyFinishedLot',
  type: 'action',
  unsanitizedApiName: 'certify-finished-lot',
  osdkMetadata: $osdkMetadata,
};
