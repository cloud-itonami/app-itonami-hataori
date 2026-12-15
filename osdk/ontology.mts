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
  description: "Common governed interface for cloud-itonami/app-itonami-hataori under ADR-2608130100 and ADR-0093.",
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

export const objFabricCuttingPlan = defineObject({
  apiName: "FabricCuttingPlan",
  displayName: "Fabric Cutting Plan",
  pluralDisplayName: "Fabric Cutting Plans",
  description: "A cutting plan record specifying fabric layouts, marker efficiency, and cut quantities for a production run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fabricType: str(),
    markerEfficiencyPercent: dbl(),
    cutQuantity: int(),
    cuttingDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGarmentAssemblyRecord = defineObject({
  apiName: "GarmentAssemblyRecord",
  displayName: "Garment Assembly Record",
  pluralDisplayName: "Garment Assembly Records",
  description: "Assembly record tracking stitch operations, operator assignments, and fair-labor compliance for a garment unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stitchCount: int(),
    operatorId: str(),
    fairLaborVerified: bool(),
    assemblyDate: ts(),
    needleDetectResult: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspectionRecord = defineObject({
  apiName: "QualityInspectionRecord",
  displayName: "Quality Inspection Record",
  pluralDisplayName: "Quality Inspection Records",
  description: "QC inspection record capturing defect findings, needle-detect results, and pass/fail disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    defectCount: int(),
    inspectionType: str(),
    passRatePercent: dbl(),
    inspectionDate: ts(),
    isNeedleDetectPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedLotAttestation = defineObject({
  apiName: "FinishedLotAttestation",
  displayName: "Finished Lot Attestation",
  pluralDisplayName: "Finished Lot Attestations",
  description: "Attestation record certifying that a finished lot meets fair-labor and quality standards before dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotIdentifier: str(),
    totalUnits: int(),
    fairLaborProvenanceScore: dbl(),
    attestationDate: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatternGradingSpec = defineObject({
  apiName: "PatternGradingSpec",
  displayName: "Pattern Grading Specification",
  pluralDisplayName: "Pattern Grading Specifications",
  description: "Pattern grading specification defining size runs, grading rules, and measurement tolerances.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    baseSize: str(),
    sizeRange: str(),
    gradingToleranceMm: dbl(),
    specDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishingPackingRecord = defineObject({
  apiName: "FinishingPackingRecord",
  displayName: "Finishing and Packing Record",
  pluralDisplayName: "Finishing and Packing Records",
  description: "Record tracking finishing operations (pressing, labeling) and packing details for dispatched garments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pressMethod: str(),
    packQuantity: int(),
    packingDate: ts(),
    fairLaborLabelApplied: bool(),
    dispatchReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGradingSpecToCuttingPlan = defineLink({
  apiName: "gradingSpecToCuttingPlan",
  one: {
    object: objPatternGradingSpec,
    metadata: {
      apiName: "cuttingPlans",
      displayName: "cuttingPlans",
      pluralDisplayName: "cuttingPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabricCuttingPlan,
    metadata: {
      apiName: "gradingSpec",
      displayName: "gradingSpec",
      pluralDisplayName: "gradingSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCuttingPlanToAssemblyRecord = defineLink({
  apiName: "cuttingPlanToAssemblyRecord",
  one: {
    object: objFabricCuttingPlan,
    metadata: {
      apiName: "assemblyRecords",
      displayName: "assemblyRecords",
      pluralDisplayName: "assemblyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGarmentAssemblyRecord,
    metadata: {
      apiName: "cuttingPlan",
      displayName: "cuttingPlan",
      pluralDisplayName: "cuttingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssemblyRecordToInspectionRecord = defineLink({
  apiName: "assemblyRecordToInspectionRecord",
  one: {
    object: objGarmentAssemblyRecord,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspectionRecord,
    metadata: {
      apiName: "assemblyRecord",
      displayName: "assemblyRecord",
      pluralDisplayName: "assemblyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionRecordToLotAttestation = defineLink({
  apiName: "inspectionRecordToLotAttestation",
  one: {
    object: objQualityInspectionRecord,
    metadata: {
      apiName: "lotAttestations",
      displayName: "lotAttestations",
      pluralDisplayName: "lotAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedLotAttestation,
    metadata: {
      apiName: "inspectionRecord",
      displayName: "inspectionRecord",
      pluralDisplayName: "inspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotAttestationToFinishingRecord = defineLink({
  apiName: "lotAttestationToFinishingRecord",
  one: {
    object: objFinishedLotAttestation,
    metadata: {
      apiName: "finishingRecords",
      displayName: "finishingRecords",
      pluralDisplayName: "finishingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishingPackingRecord,
    metadata: {
      apiName: "lotAttestation",
      displayName: "lotAttestation",
      pluralDisplayName: "lotAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveCuttingPlan = defineCreateObjectAction({
  objectType: objFabricCuttingPlan,
  apiName: "approve-cutting-plan",
  displayName: "Approve Cutting Plan",
  description: "Approve a fabric cutting plan after marker efficiency and cut quantity validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fabricType: reqStr(),
    markerEfficiencyPercent: reqDbl(),
    cutQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFairLaborAssembly = defineCreateObjectAction({
  objectType: objGarmentAssemblyRecord,
  apiName: "verify-fair-labor-assembly",
  displayName: "Verify Fair Labor Assembly",
  description: "Verify fair-labor provenance for a garment assembly record against operator wage compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stitchCount: reqInt(),
    operatorId: reqStr(),
    fairLaborVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPassQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspectionRecord,
  apiName: "pass-quality-inspection",
  displayName: "Pass Quality Inspection",
  description: "Mark a quality inspection record as passed when defect count and needle-detect results meet thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    defectCount: reqInt(),
    inspectionType: reqStr(),
    passRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyFinishedLot = defineCreateObjectAction({
  objectType: objFinishedLotAttestation,
  apiName: "certify-finished-lot",
  displayName: "Certify Finished Lot",
  description: "Issue a fair-labor certification for a finished lot when provenance score exceeds gate G9 threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotIdentifier: reqStr(),
    totalUnits: reqInt(),
    fairLaborProvenanceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchPackedLot = defineCreateObjectAction({
  objectType: objFinishingPackingRecord,
  apiName: "dispatch-packed-lot",
  displayName: "Dispatch Packed Lot",
  description: "Mark a finishing and packing record as dispatch-ready after fair-labor label verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pressMethod: reqStr(),
    packQuantity: reqInt(),
    packingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
