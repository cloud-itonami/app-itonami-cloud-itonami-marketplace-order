import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmSubOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    estimatedDelivery: {
      displayName: 'EstimatedDelivery';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    lineItems: {
      displayName: 'LineItems';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sellerId: {
      displayName: 'SellerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingStatus: {
      displayName: 'ShippingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    subOrderAmount: {
      displayName: 'SubOrderAmount';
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
   * Transitions a seller sub-order from pending to confirmed state, triggering settlement projection generation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lineItems: ActionParam.PrimitiveType<'integer'>;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly shippingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly subOrderAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a seller sub-order from pending to confirmed state, triggering settlement projection generation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmSubOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmSubOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a seller sub-order from pending to confirmed state, triggering settlement projection generation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedDelivery]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} lineItems
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"string">} [shippingStatus]
 * @param {ActionParam.PrimitiveType<"double">} subOrderAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmSubOrder extends ActionDefinition<confirmSubOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmSubOrder';
    description: 'Transitions a seller sub-order from pending to confirmed state, triggering settlement projection generation.';
    displayName: 'Confirm Sub-Order';
    modifiedEntities: {
      SellerSubOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmSubOrder.ParamsDefinition;
    rid: 'ri.action.confirm-sub-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-sub-order';

    signatures: confirmSubOrder.Signatures;
  };
  apiName: 'confirmSubOrder';
  type: 'action';
  unsanitizedApiName: 'confirm-sub-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmSubOrder: confirmSubOrder = {
  apiName: 'confirmSubOrder',
  type: 'action',
  unsanitizedApiName: 'confirm-sub-order',
  osdkMetadata: $osdkMetadata,
};
