export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-order" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplaceorderorchestration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceOrd" as const;
export const ONTOLOGY_DISPLAY_NAME = "Federated Marketplace Order Orchestration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a cross-actor marketplace order orchestrator that decomposes a parent basket into per-seller sub-orders, governs their lifecycle through phase transitions, and coordinates settlement and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-order-orchestration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketplaceOrder": "entityId",
  "SellerSubOrder": "entityId",
  "OrderPhase": "entityId",
  "SettlementProjection": "entityId",
  "FulfillmentProjection": "entityId",
  "OrderOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "place-marketplace-order": {
    "objectType": "MarketplaceOrder",
    "primaryKey": "entityId"
  },
  "confirm-sub-order": {
    "objectType": "SellerSubOrder",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "FulfillmentProjection",
    "primaryKey": "entityId"
  },
  "govern-order-transition": {
    "objectType": "OrderOperation",
    "primaryKey": "entityId"
  },
  "settle-seller-payout": {
    "objectType": "SettlementProjection",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
