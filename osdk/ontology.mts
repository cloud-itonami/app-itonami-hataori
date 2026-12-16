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

export const objPatternGradingSpec = defineObject({
  apiName: "PatternGradingSpec",
  displayName: "Pattern Grading Specification",
  pluralDisplayName: "Pattern Grading Specifications",
  description: "A graded pattern specification defining size runs and measurement tolerances for a garment style.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    styleCode: str(),
    sizeRun: str(),
    gradingToleranceMm: dbl(),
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

export const objFabricCuttingPlan = defineObject({
  apiName: "FabricCuttingPlan",
  displayName: "Fabric Cutting Plan",
  pluralDisplayName: "Fabric Cutting Plans",
  description: "A cutting plan derived from a graded pattern, specifying marker layout, fabric consumption, and cut quantities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    markerLayoutId: str(),
    fabricConsumptionMeters: dbl(),
    cutQuantity: int(),
    cuttingApproved: bool(),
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

export const objGarmentAssemblyRecord = defineObject({
  apiName: "GarmentAssemblyRecord",
  displayName: "Garment Assembly Record",
  pluralDisplayName: "Garment Assembly Records",
  description: "A record of garment assembly including operator identity, fair-labor verification, and stitch count.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    stitchCount: int(),
    fairLaborVerified: bool(),
    assemblyTimestamp: ts(),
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

export const objQualityInspectionRecord = defineObject({
  apiName: "QualityInspectionRecord",
  displayName: "Quality Inspection Record",
  pluralDisplayName: "Quality Inspection Records",
  description: "A needle-detect and visual quality inspection record for a finished garment unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    needleDetectResult: str(),
    defectCount: int(),
    inspectionPassed: bool(),
    inspectedAt: ts(),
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

export const objFinishingPackingRecord = defineObject({
  apiName: "FinishingPackingRecord",
  displayName: "Finishing and Packing Record",
  pluralDisplayName: "Finishing and Packing Records",
  description: "A record of finishing operations and packing for a completed lot of garments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotId: str(),
    packedQuantity: int(),
    packagingType: str(),
    dispatched: bool(),
    finishedAt: ts(),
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

export const objFinishedLotAttestation = defineObject({
  apiName: "FinishedLotAttestation",
  displayName: "Finished Lot Attestation",
  pluralDisplayName: "Finished Lot Attestations",
  description: "A governance attestation certifying that a finished lot meets fair-labor, quality, and compliance requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestedLotId: str(),
    fairLaborProvenanceDigest: str(),
    certified: bool(),
    certifiedAt: ts(),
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

export const linkInspectionRecordToFinishingRecord = defineLink({
  apiName: "inspectionRecordToFinishingRecord",
  one: {
    object: objQualityInspectionRecord,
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
      apiName: "inspectionRecord",
      displayName: "inspectionRecord",
      pluralDisplayName: "inspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFinishingRecordToLotAttestation = defineLink({
  apiName: "finishingRecordToLotAttestation",
  one: {
    object: objFinishingPackingRecord,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedLotAttestation,
    metadata: {
      apiName: "finishingRecord",
      displayName: "finishingRecord",
      pluralDisplayName: "finishingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hataoriGarmentLoomToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hataoriGarmentLoomGovernedRecords",
      displayName: "hataoriGarmentLoomGovernedRecords",
      pluralDisplayName: "hataoriGarmentLoomGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatternGradingSpec,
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
  apiName: "hataoriGarmentLoomToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hataoriGarmentLoomDomainItems",
      displayName: "hataoriGarmentLoomDomainItems",
      pluralDisplayName: "hataoriGarmentLoomDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatternGradingSpec,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveCuttingPlan = defineCreateObjectAction({
  objectType: objFabricCuttingPlan,
  apiName: "approve-cutting-plan",
  displayName: "Approve Cutting Plan",
  description: "Approve a fabric cutting plan, setting the cuttingApproved flag to true and binding the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    markerLayoutId: reqStr(),
    fabricConsumptionMeters: reqDbl(),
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
  description: "Verify fair-labor compliance for a garment assembly record, setting fairLaborVerified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    stitchCount: reqInt(),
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
  description: "Mark a quality inspection record as passed, recording the needle-detect result and inspection timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    needleDetectResult: reqStr(),
    defectCount: reqInt(),
    inspectionPassed: reqBool(),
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
  description: "Dispatch a finished and packed lot, setting the dispatched flag to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotId: reqStr(),
    packedQuantity: reqInt(),
    packagingType: reqStr(),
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
  description: "Issue a certification for a finished lot, binding the fair-labor provenance digest and setting certified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestedLotId: reqStr(),
    fairLaborProvenanceDigest: reqStr(),
    certified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
