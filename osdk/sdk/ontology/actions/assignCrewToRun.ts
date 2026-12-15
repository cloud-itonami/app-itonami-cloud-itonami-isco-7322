import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    provenanceVerified: {
      displayName: 'ProvenanceVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    roleClassification: {
      displayName: 'RoleClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftCapacityHours: {
      displayName: 'ShiftCapacityHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shokuninName: {
      displayName: 'ShokuninName';
      multiplicity: false;
      nullable: false;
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
   * Assigns a verified crew member to a press run order, enforcing provenance and capacity invariants.
   */
  export interface Params {
    readonly certificationExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly provenanceVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly roleClassification: ActionParam.PrimitiveType<'string'>;

    readonly shiftCapacityHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shokuninName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a verified crew member to a press run order, enforcing provenance and capacity invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a verified crew member to a press run order, enforcing provenance and capacity invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [certificationExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} provenanceVerified
 * @param {ActionParam.PrimitiveType<"string">} roleClassification
 * @param {ActionParam.PrimitiveType<"integer">} [shiftCapacityHours]
 * @param {ActionParam.PrimitiveType<"string">} shokuninName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToRun extends ActionDefinition<assignCrewToRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToRun';
    description: 'Assigns a verified crew member to a press run order, enforcing provenance and capacity invariants.';
    displayName: 'Assign Crew to Press Run';
    modifiedEntities: {
      PrintShopCrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToRun.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-run';

    signatures: assignCrewToRun.Signatures;
  };
  apiName: 'assignCrewToRun';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToRun: assignCrewToRun = {
  apiName: 'assignCrewToRun',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-run',
  osdkMetadata: $osdkMetadata,
};
