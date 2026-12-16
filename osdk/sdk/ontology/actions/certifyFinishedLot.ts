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
    attestedLotId: {
      displayName: 'AttestedLotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certified: {
      displayName: 'Certified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    certifiedAt: {
      displayName: 'CertifiedAt';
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
    fairLaborProvenanceDigest: {
      displayName: 'FairLaborProvenanceDigest';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Issue a certification for a finished lot, binding the fair-labor provenance digest and setting certified to true.
   */
  export interface Params {
    readonly attestedLotId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly certified: ActionParam.PrimitiveType<'boolean'>;

    readonly certifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairLaborProvenanceDigest: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a certification for a finished lot, binding the fair-labor provenance digest and setting certified to true.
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
 * Issue a certification for a finished lot, binding the fair-labor provenance digest and setting certified to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestedLotId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} certified
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fairLaborProvenanceDigest
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyFinishedLot extends ActionDefinition<certifyFinishedLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyFinishedLot';
    description: 'Issue a certification for a finished lot, binding the fair-labor provenance digest and setting certified to true.';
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
