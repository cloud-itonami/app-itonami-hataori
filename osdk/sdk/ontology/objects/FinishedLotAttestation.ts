import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QualityInspectionRecord } from './QualityInspectionRecord.js';
import type { FinishingPackingRecord } from './FinishingPackingRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FinishedLotAttestation {
  export type PropertyKeys =
    | 'attestationDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fairLaborProvenanceScore'
    | 'governanceStatus'
    | 'isCertified'
    | 'lotIdentifier'
    | 'totalUnits'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly finishingRecords: FinishingPackingRecord.ObjectSet;
    readonly inspectionRecord: $SingleLinkAccessor<QualityInspectionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationDate'
     */
    readonly attestationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FairLaborProvenanceScore'
     */
    readonly fairLaborProvenanceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotIdentifier'
     */
    readonly lotIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalUnits'
     */
    readonly totalUnits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FinishedLotAttestation, FinishedLotAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedLotAttestation.Props = keyof FinishedLotAttestation.Props,
  > = $Osdk.Instance<FinishedLotAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedLotAttestation.Props = keyof FinishedLotAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FinishedLotAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FinishedLotAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinishedLotAttestation.ObjectSet;
    props: FinishedLotAttestation.Props;
    linksType: FinishedLotAttestation.Links;
    strictProps: FinishedLotAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FinishedLotAttestation';
    description: 'Attestation record certifying that a finished lot meets fair-labor and quality standards before dispatch.';
    displayName: 'Finished Lot Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      finishingRecords: $ObjectMetadata.Link<FinishingPackingRecord, true>;
      inspectionRecord: $ObjectMetadata.Link<QualityInspectionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationDate'
       */
      attestationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FairLaborProvenanceScore'
       */
      fairLaborProvenanceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotIdentifier'
       */
      lotIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalUnits'
       */
      totalUnits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FinishedLotAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinishedLotAttestation = {
  type: 'object',
  apiName: 'FinishedLotAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinishedLotAttestation',
  },
} satisfies FinishedLotAttestation & { internalDoNotUseMetadata: { rid: string } } as FinishedLotAttestation;
