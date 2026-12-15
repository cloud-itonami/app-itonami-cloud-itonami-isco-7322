export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-732-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.printshopschedulingisco7322" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Print Shop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7322 (Printers): governs print-shop crew scheduling, supply coordination, and press-run logistics through a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/print-shop-scheduling-isco-7322-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PrintShopCrewMember": "entityId",
  "PressRunOrder": "entityId",
  "SupplyChainItem": "entityId",
  "GovernorDecisionRecord": "entityId",
  "ShopProvenanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-press-run": {
    "objectType": "PressRunOrder",
    "primaryKey": "entityId"
  },
  "assign-crew-to-run": {
    "objectType": "PrintShopCrewMember",
    "primaryKey": "entityId"
  },
  "trigger-supply-reorder": {
    "objectType": "SupplyChainItem",
    "primaryKey": "entityId"
  },
  "record-governor-hold": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "attest-shop-provenance": {
    "objectType": "ShopProvenanceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
