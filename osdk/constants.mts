export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hataori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hataori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hataorigarmentloom" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHataori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hataori Garment Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for cut-make-trim garment production covering pattern grading, fabric cutting, assembly, quality inspection, and finishing with fair-labor provenance tracking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hataoriGarmentLoomToRepositoryAnchor",
    "fromObject": "PatternGradingSpec",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hataoriGarmentLoomToCanonicalParent",
    "fromObject": "PatternGradingSpec",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hataori-garment-loom-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatternGradingSpec": "entityId",
  "FabricCuttingPlan": "entityId",
  "GarmentAssemblyRecord": "entityId",
  "QualityInspectionRecord": "entityId",
  "FinishingPackingRecord": "entityId",
  "FinishedLotAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-cutting-plan": {
    "objectType": "FabricCuttingPlan",
    "primaryKey": "entityId"
  },
  "verify-fair-labor-assembly": {
    "objectType": "GarmentAssemblyRecord",
    "primaryKey": "entityId"
  },
  "pass-quality-inspection": {
    "objectType": "QualityInspectionRecord",
    "primaryKey": "entityId"
  },
  "dispatch-packed-lot": {
    "objectType": "FinishingPackingRecord",
    "primaryKey": "entityId"
  },
  "certify-finished-lot": {
    "objectType": "FinishedLotAttestation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
