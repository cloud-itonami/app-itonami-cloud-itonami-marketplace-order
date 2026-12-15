import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeMarketplaceOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buyerId: {
      displayName: 'BuyerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    codFlag: {
      displayName: 'CodFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new parent marketplace order from a buyer's basket, decomposing it into per-seller sub-orders based on catalog assignments.
   */
  export interface Params {
    readonly buyerId: ActionParam.PrimitiveType<'string'>;

    readonly codFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new parent marketplace order from a buyer's basket, decomposing it into per-seller sub-orders based on catalog assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeMarketplaceOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeMarketplaceOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new parent marketplace order from a buyer's basket, decomposing it into per-seller sub-orders based on catalog assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buyerId
 * @param {ActionParam.PrimitiveType<"boolean">} [codFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeMarketplaceOrder extends ActionDefinition<placeMarketplaceOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeMarketplaceOrder';
    description: "Creates a new parent marketplace order from a buyer's basket, decomposing it into per-seller sub-orders based on catalog assignments.";
    displayName: 'Place Marketplace Order';
    modifiedEntities: {
      MarketplaceOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeMarketplaceOrder.ParamsDefinition;
    rid: 'ri.action.place-marketplace-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-marketplace-order';

    signatures: placeMarketplaceOrder.Signatures;
  };
  apiName: 'placeMarketplaceOrder';
  type: 'action';
  unsanitizedApiName: 'place-marketplace-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeMarketplaceOrder: placeMarketplaceOrder = {
  apiName: 'placeMarketplaceOrder',
  type: 'action',
  unsanitizedApiName: 'place-marketplace-order',
  osdkMetadata: $osdkMetadata,
};
