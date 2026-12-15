import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernorHold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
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
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    invariantTriggered: {
      displayName: 'InvariantTriggered';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineStage: {
      displayName: 'PipelineStage';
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
   * Logs a hard hold decision when a non-overridable invariant is violated, blocking further pipeline progression.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly invariantTriggered: ActionParam.PrimitiveType<'string'>;

    readonly pipelineStage?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a hard hold decision when a non-overridable invariant is violated, blocking further pipeline progression.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernorHold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernorHold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a hard hold decision when a non-overridable invariant is violated, blocking further pipeline progression.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} invariantTriggered
 * @param {ActionParam.PrimitiveType<"string">} [pipelineStage]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernorHold extends ActionDefinition<recordGovernorHold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernorHold';
    description: 'Logs a hard hold decision when a non-overridable invariant is violated, blocking further pipeline progression.';
    displayName: 'Record Governor Hold';
    modifiedEntities: {
      GovernorDecisionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernorHold.ParamsDefinition;
    rid: 'ri.action.record-governor-hold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governor-hold';

    signatures: recordGovernorHold.Signatures;
  };
  apiName: 'recordGovernorHold';
  type: 'action';
  unsanitizedApiName: 'record-governor-hold';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernorHold: recordGovernorHold = {
  apiName: 'recordGovernorHold',
  type: 'action',
  unsanitizedApiName: 'record-governor-hold',
  osdkMetadata: $osdkMetadata,
};
