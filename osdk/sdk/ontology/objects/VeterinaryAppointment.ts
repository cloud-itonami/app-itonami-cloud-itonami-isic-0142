import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HerdRecord } from './HerdRecord.js';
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

export namespace VeterinaryAppointment {
  export type PropertyKeys =
    | 'appointmentId'
    | 'costEstimate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'herdId'
    | 'procedureType'
    | 'scheduledDate'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appointments: $SingleLinkAccessor<HerdRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppointmentId'
     */
    readonly appointmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CostEstimate'
     */
    readonly costEstimate: $PropType['double'] | undefined;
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
     *   display name: 'HerdId'
     */
    readonly herdId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureType'
     */
    readonly procedureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<VeterinaryAppointment, VeterinaryAppointment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VeterinaryAppointment.Props = keyof VeterinaryAppointment.Props,
  > = $Osdk.Instance<VeterinaryAppointment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VeterinaryAppointment.Props = keyof VeterinaryAppointment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VeterinaryAppointment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VeterinaryAppointment';
  primaryKeyApiName: 'appointmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VeterinaryAppointment.ObjectSet;
    props: VeterinaryAppointment.Props;
    linksType: VeterinaryAppointment.Links;
    strictProps: VeterinaryAppointment.StrictProps;
    requiredProps: 'appointmentId';
    apiName: 'VeterinaryAppointment';
    description: 'A scheduled veterinary visit or procedure for an equine or the facility.';
    displayName: 'Veterinary Appointment';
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
      appointments: $ObjectMetadata.Link<HerdRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'appointmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppointmentId'
       */
      appointmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CostEstimate'
       */
      costEstimate: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'HerdId'
       */
      herdId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureType'
       */
      procedureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.VeterinaryAppointment';
    status: 'ACTIVE';
    titleProperty: 'appointmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const VeterinaryAppointment = {
  type: 'object',
  apiName: 'VeterinaryAppointment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'appointmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VeterinaryAppointment',
  },
} satisfies VeterinaryAppointment & { internalDoNotUseMetadata: { rid: string } } as VeterinaryAppointment;
