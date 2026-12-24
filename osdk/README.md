<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hataori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hataori-v1`
- **Display Name**: Hataori Garment Ontology
- **Verification State**: `confirmed` (GarmentAssemblyRecord, QualityInspectionRecord, FinishingPackingRecord only; the other classes stay `hypothesis`)
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hataoriGarmentLoomToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hataoriGarmentLoomToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PatternGradingSpec` (PK: `entityId`) — A graded pattern specification defining size runs and measurement tolerances for a garment style.
- `FabricCuttingPlan` (PK: `entityId`) — A cutting plan derived from a graded pattern, specifying marker layout, fabric consumption, and cut quantities.
- `GarmentAssemblyRecord` (PK: `entityId`) — A record of garment assembly including operator identity, fair-labor verification, and stitch count.
- `QualityInspectionRecord` (PK: `entityId`) — A needle-detect and visual quality inspection record for a finished garment unit.
- `FinishingPackingRecord` (PK: `entityId`) — A record of finishing operations and packing for a completed lot of garments.
- `FinishedLotAttestation` (PK: `entityId`) — A governance attestation certifying that a finished lot meets fair-labor, quality, and compliance requirements.
