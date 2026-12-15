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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-order under ADR-2608130100 and ADR-0093.",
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

export const objMarketplaceOrder = defineObject({
  apiName: "MarketplaceOrder",
  displayName: "Marketplace Order",
  pluralDisplayName: "Marketplace Orders",
  description: "A parent-level order aggregating multiple seller sub-orders into a single buyer basket, serving as the top-level orchestration entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buyerId: str(),
    totalAmount: dbl(),
    currencyCode: str(),
    codFlag: bool(),
    currentPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerSubOrder = defineObject({
  apiName: "SellerSubOrder",
  displayName: "Seller Sub-Order",
  pluralDisplayName: "Seller Sub-Orders",
  description: "A per-seller decomposition of a marketplace order, representing an independent fulfillment unit that picks, packs, and ships separately.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerId: str(),
    lineItems: int(),
    subOrderAmount: dbl(),
    shippingStatus: str(),
    estimatedDelivery: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderPhase = defineObject({
  apiName: "OrderPhase",
  displayName: "Order Phase",
  pluralDisplayName: "Order Phases",
  description: "A named lifecycle phase in the order state machine, governing which transitions are valid and what operations are permitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    isTerminal: bool(),
    allowedTransitions: int(),
    enteredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementProjection = defineObject({
  apiName: "SettlementProjection",
  displayName: "Settlement Projection",
  pluralDisplayName: "Settlement Projections",
  description: "A downstream projection consumed by the settlement actor, containing payment and payout data derived from confirmed sub-orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerId: str(),
    payoutAmount: dbl(),
    platformFee: dbl(),
    settlementStatus: str(),
    processedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfillmentProjection = defineObject({
  apiName: "FulfillmentProjection",
  displayName: "Fulfillment Projection",
  pluralDisplayName: "Fulfillment Projections",
  description: "A downstream projection consumed by the fulfillment actor, containing shipping and logistics data derived from packed sub-orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerId: str(),
    trackingNumber: str(),
    carrierCode: str(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderOperation = defineObject({
  apiName: "OrderOperation",
  displayName: "Order Operation",
  pluralDisplayName: "Order Operations",
  description: "A discrete operation node in the order operation graph, tracking individual state transitions and their governance outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    initiatedBy: str(),
    governorVerdict: str(),
    executedAt: ts(),
    isReplayable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasSubOrders = defineLink({
  apiName: "hasSubOrders",
  one: {
    object: objMarketplaceOrder,
    metadata: {
      apiName: "subOrders",
      displayName: "subOrders",
      pluralDisplayName: "subOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerSubOrder,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransitionsToPhase = defineLink({
  apiName: "transitionsToPhase",
  one: {
    object: objSellerSubOrder,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderPhase,
    metadata: {
      apiName: "phasesReached",
      displayName: "phasesReached",
      pluralDisplayName: "phasesReached",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesSettlement = defineLink({
  apiName: "producesSettlement",
  one: {
    object: objSellerSubOrder,
    metadata: {
      apiName: "settlementProjections",
      displayName: "settlementProjections",
      pluralDisplayName: "settlementProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementProjection,
    metadata: {
      apiName: "sourceSubOrder",
      displayName: "sourceSubOrder",
      pluralDisplayName: "sourceSubOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesFulfillment = defineLink({
  apiName: "producesFulfillment",
  one: {
    object: objSellerSubOrder,
    metadata: {
      apiName: "fulfillmentProjections",
      displayName: "fulfillmentProjections",
      pluralDisplayName: "fulfillmentProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentProjection,
    metadata: {
      apiName: "sourceSubOrder",
      displayName: "sourceSubOrder",
      pluralDisplayName: "sourceSubOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsOperation = defineLink({
  apiName: "recordsOperation",
  one: {
    object: objMarketplaceOrder,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderOperation,
    metadata: {
      apiName: "orderRecord",
      displayName: "orderRecord",
      pluralDisplayName: "orderRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPlaceMarketplaceOrder = defineCreateObjectAction({
  objectType: objMarketplaceOrder,
  apiName: "place-marketplace-order",
  displayName: "Place Marketplace Order",
  description: "Creates a new parent marketplace order from a buyer's basket, decomposing it into per-seller sub-orders based on catalog assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buyerId: reqStr(),
    totalAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmSubOrder = defineCreateObjectAction({
  objectType: objSellerSubOrder,
  apiName: "confirm-sub-order",
  displayName: "Confirm Sub-Order",
  description: "Transitions a seller sub-order from pending to confirmed state, triggering settlement projection generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerId: reqStr(),
    lineItems: reqInt(),
    subOrderAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objFulfillmentProjection,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Marks a fulfillment projection as dispatched with carrier and tracking information, advancing the sub-order to in-transit phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerId: reqStr(),
    trackingNumber: reqStr(),
    carrierCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernOrderTransition = defineCreateObjectAction({
  objectType: objOrderOperation,
  apiName: "govern-order-transition",
  displayName: "Govern Order Transition",
  description: "Evaluates a proposed order state transition against the governor rules and records the verdict (approved, rejected, or deferred).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    initiatedBy: reqStr(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleSellerPayout = defineCreateObjectAction({
  objectType: objSettlementProjection,
  apiName: "settle-seller-payout",
  displayName: "Settle Seller Payout",
  description: "Processes a pending settlement projection, calculating platform fees and marking the payout as processed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerId: reqStr(),
    payoutAmount: reqDbl(),
    platformFee: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
