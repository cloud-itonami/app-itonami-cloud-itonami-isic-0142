import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHerdCensus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    breedingStatus: {
      displayName: 'BreedingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    lastCensusDate: {
      displayName: 'LastCensusDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    populationCount: {
      displayName: 'PopulationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    welfareScore: {
      displayName: 'WelfareScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Updates the population count and welfare score for a herd record based on the latest census data.
   */
  export interface Params {
    readonly breedingStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdId: ActionParam.PrimitiveType<'string'>;

    readonly lastCensusDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly populationCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welfareScore?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the population count and welfare score for a herd record based on the latest census data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHerdCensus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHerdCensus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the population count and welfare score for a herd record based on the latest census data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} breedingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} herdId
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCensusDate
 * @param {ActionParam.PrimitiveType<"integer">} populationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [welfareScore]
 */
export interface registerHerdCensus extends ActionDefinition<registerHerdCensus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHerdCensus';
    description: 'Updates the population count and welfare score for a herd record based on the latest census data.';
    displayName: 'Register Herd Census';
    modifiedEntities: {
      HerdRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHerdCensus.ParamsDefinition;
    rid: 'ri.action.register-herd-census';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-herd-census';

    signatures: registerHerdCensus.Signatures;
  };
  apiName: 'registerHerdCensus';
  type: 'action';
  unsanitizedApiName: 'register-herd-census';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHerdCensus: registerHerdCensus = {
  apiName: 'registerHerdCensus',
  type: 'action',
  unsanitizedApiName: 'register-herd-census',
  osdkMetadata: $osdkMetadata,
};
