import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePressRun {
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
    estimatedCompletion: {
      displayName: 'EstimatedCompletion';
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
    jobTitle: {
      displayName: 'JobTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paperStockGrade: {
      displayName: 'PaperStockGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualityTier: {
      displayName: 'QualityTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantitySheets: {
      displayName: 'QuantitySheets';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduledStartTime: {
      displayName: 'ScheduledStartTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates or updates a press run order with scheduling parameters, triggering the governor pipeline for approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCompletion?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobTitle: ActionParam.PrimitiveType<'string'>;

    readonly paperStockGrade: ActionParam.PrimitiveType<'string'>;

    readonly qualityTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantitySheets: ActionParam.PrimitiveType<'integer'>;

    readonly scheduledStartTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a press run order with scheduling parameters, triggering the governor pipeline for approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePressRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePressRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a press run order with scheduling parameters, triggering the governor pipeline for approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedCompletion]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobTitle
 * @param {ActionParam.PrimitiveType<"string">} paperStockGrade
 * @param {ActionParam.PrimitiveType<"string">} [qualityTier]
 * @param {ActionParam.PrimitiveType<"integer">} quantitySheets
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStartTime]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface schedulePressRun extends ActionDefinition<schedulePressRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePressRun';
    description: 'Creates or updates a press run order with scheduling parameters, triggering the governor pipeline for approval.';
    displayName: 'Schedule Press Run';
    modifiedEntities: {
      PressRunOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePressRun.ParamsDefinition;
    rid: 'ri.action.schedule-press-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-press-run';

    signatures: schedulePressRun.Signatures;
  };
  apiName: 'schedulePressRun';
  type: 'action';
  unsanitizedApiName: 'schedule-press-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePressRun: schedulePressRun = {
  apiName: 'schedulePressRun',
  type: 'action',
  unsanitizedApiName: 'schedule-press-run',
  osdkMetadata: $osdkMetadata,
};
