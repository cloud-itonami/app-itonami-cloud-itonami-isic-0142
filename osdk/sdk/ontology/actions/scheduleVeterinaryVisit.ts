import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleVeterinaryVisit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentId: {
      displayName: 'AppointmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    costEstimate: {
      displayName: 'CostEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    herdId: {
      displayName: 'HerdId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procedureType: {
      displayName: 'ProcedureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Creates a new veterinary appointment linked to a herd record with a specified procedure type and date.
   */
  export interface Params {
    readonly appointmentId: ActionParam.PrimitiveType<'string'>;

    readonly costEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedureType: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new veterinary appointment linked to a herd record with a specified procedure type and date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleVeterinaryVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleVeterinaryVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new veterinary appointment linked to a herd record with a specified procedure type and date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appointmentId
 * @param {ActionParam.PrimitiveType<"double">} [costEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [herdId]
 * @param {ActionParam.PrimitiveType<"string">} procedureType
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleVeterinaryVisit extends ActionDefinition<scheduleVeterinaryVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleVeterinaryVisit';
    description: 'Creates a new veterinary appointment linked to a herd record with a specified procedure type and date.';
    displayName: 'Schedule Veterinary Visit';
    modifiedEntities: {
      VeterinaryAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleVeterinaryVisit.ParamsDefinition;
    rid: 'ri.action.schedule-veterinary-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-veterinary-visit';

    signatures: scheduleVeterinaryVisit.Signatures;
  };
  apiName: 'scheduleVeterinaryVisit';
  type: 'action';
  unsanitizedApiName: 'schedule-veterinary-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleVeterinaryVisit: scheduleVeterinaryVisit = {
  apiName: 'scheduleVeterinaryVisit',
  type: 'action',
  unsanitizedApiName: 'schedule-veterinary-visit',
  osdkMetadata: $osdkMetadata,
};
