import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleSellerPayout {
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
    payoutAmount: {
      displayName: 'PayoutAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    platformFee: {
      displayName: 'PlatformFee';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    processedAt: {
      displayName: 'ProcessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sellerId: {
      displayName: 'SellerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementStatus: {
      displayName: 'SettlementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Processes a pending settlement projection, calculating platform fees and marking the payout as processed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payoutAmount: ActionParam.PrimitiveType<'double'>;

    readonly platformFee: ActionParam.PrimitiveType<'double'>;

    readonly processedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly settlementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes a pending settlement projection, calculating platform fees and marking the payout as processed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleSellerPayout.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleSellerPayout.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes a pending settlement projection, calculating platform fees and marking the payout as processed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} payoutAmount
 * @param {ActionParam.PrimitiveType<"double">} platformFee
 * @param {ActionParam.PrimitiveType<"timestamp">} [processedAt]
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"string">} [settlementStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleSellerPayout extends ActionDefinition<settleSellerPayout.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleSellerPayout';
    description: 'Processes a pending settlement projection, calculating platform fees and marking the payout as processed.';
    displayName: 'Settle Seller Payout';
    modifiedEntities: {
      SettlementProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: settleSellerPayout.ParamsDefinition;
    rid: 'ri.action.settle-seller-payout';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-seller-payout';

    signatures: settleSellerPayout.Signatures;
  };
  apiName: 'settleSellerPayout';
  type: 'action';
  unsanitizedApiName: 'settle-seller-payout';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleSellerPayout: settleSellerPayout = {
  apiName: 'settleSellerPayout',
  type: 'action',
  unsanitizedApiName: 'settle-seller-payout',
  osdkMetadata: $osdkMetadata,
};
