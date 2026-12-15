import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerSupplyReorder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStockLevel: {
      displayName: 'CurrentStockLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastRestockDate: {
      displayName: 'LastRestockDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplierReference: {
      displayName: 'SupplierReference';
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
   * Initiates a reorder when stock falls below threshold, coordinating with the press run schedule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStockLevel: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly reorderThreshold: ActionParam.PrimitiveType<'double'>;

    readonly supplierReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a reorder when stock falls below threshold, coordinating with the press run schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerSupplyReorder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerSupplyReorder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a reorder when stock falls below threshold, coordinating with the press run schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentStockLevel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockDate]
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"double">} reorderThreshold
 * @param {ActionParam.PrimitiveType<"string">} [supplierReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerSupplyReorder extends ActionDefinition<triggerSupplyReorder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerSupplyReorder';
    description: 'Initiates a reorder when stock falls below threshold, coordinating with the press run schedule.';
    displayName: 'Trigger Supply Reorder';
    modifiedEntities: {
      SupplyChainItem: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerSupplyReorder.ParamsDefinition;
    rid: 'ri.action.trigger-supply-reorder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-supply-reorder';

    signatures: triggerSupplyReorder.Signatures;
  };
  apiName: 'triggerSupplyReorder';
  type: 'action';
  unsanitizedApiName: 'trigger-supply-reorder';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerSupplyReorder: triggerSupplyReorder = {
  apiName: 'triggerSupplyReorder',
  type: 'action',
  unsanitizedApiName: 'trigger-supply-reorder',
  osdkMetadata: $osdkMetadata,
};
