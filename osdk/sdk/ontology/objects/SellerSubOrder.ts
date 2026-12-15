import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketplaceOrder } from './MarketplaceOrder.js';
import type { OrderPhase } from './OrderPhase.js';
import type { SettlementProjection } from './SettlementProjection.js';
import type { FulfillmentProjection } from './FulfillmentProjection.js';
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

export namespace SellerSubOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDelivery'
    | 'executionMode'
    | 'governanceStatus'
    | 'lineItems'
    | 'sellerId'
    | 'shippingStatus'
    | 'subOrderAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly currentPhase: OrderPhase.ObjectSet;
    readonly fulfillmentProjections: FulfillmentProjection.ObjectSet;
    readonly parentOrder: $SingleLinkAccessor<MarketplaceOrder>;
    readonly settlementProjections: SettlementProjection.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EstimatedDelivery'
     */
    readonly estimatedDelivery: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineItems'
     */
    readonly lineItems: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SellerId'
     */
    readonly sellerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShippingStatus'
     */
    readonly shippingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubOrderAmount'
     */
    readonly subOrderAmount: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SellerSubOrder, SellerSubOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SellerSubOrder.Props = keyof SellerSubOrder.Props,
  > = $Osdk.Instance<SellerSubOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SellerSubOrder.Props = keyof SellerSubOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SellerSubOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SellerSubOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SellerSubOrder.ObjectSet;
    props: SellerSubOrder.Props;
    linksType: SellerSubOrder.Links;
    strictProps: SellerSubOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SellerSubOrder';
    description: 'A per-seller decomposition of a marketplace order, representing an independent fulfillment unit that picks, packs, and ships separately.';
    displayName: 'Seller Sub-Order';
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
      currentPhase: $ObjectMetadata.Link<OrderPhase, true>;
      fulfillmentProjections: $ObjectMetadata.Link<FulfillmentProjection, true>;
      parentOrder: $ObjectMetadata.Link<MarketplaceOrder, false>;
      settlementProjections: $ObjectMetadata.Link<SettlementProjection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EstimatedDelivery'
       */
      estimatedDelivery: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineItems'
       */
      lineItems: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SellerId'
       */
      sellerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShippingStatus'
       */
      shippingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubOrderAmount'
       */
      subOrderAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.SellerSubOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SellerSubOrder = {
  type: 'object',
  apiName: 'SellerSubOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SellerSubOrder',
  },
} satisfies SellerSubOrder & { internalDoNotUseMetadata: { rid: string } } as SellerSubOrder;
