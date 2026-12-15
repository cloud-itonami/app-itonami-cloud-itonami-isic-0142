import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0142 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHerdRecord = defineObject({
  apiName: "HerdRecord",
  displayName: "Herd Record",
  pluralDisplayName: "Herd Records",
  description: "A managed group of equines at a facility, tracking population, breeding status, and welfare metrics.",
  primaryKeyPropertyApiName: "herdId",
  titlePropertyApiName: "herdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    herdId: str(),
    populationCount: int(),
    breedingStatus: str(),
    lastCensusDate: ts(),
    welfareScore: dbl(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVeterinaryAppointment = defineObject({
  apiName: "VeterinaryAppointment",
  displayName: "Veterinary Appointment",
  pluralDisplayName: "Veterinary Appointments",
  description: "A scheduled veterinary visit or procedure for an equine or the facility.",
  primaryKeyPropertyApiName: "appointmentId",
  titlePropertyApiName: "appointmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appointmentId: str(),
    scheduledDate: ts(),
    procedureType: str(),
    status: str(),
    costEstimate: dbl(),
    herdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement order for feed, bedding, veterinary supplies, or equipment.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    category: str(),
    quantity: int(),
    unitCost: dbl(),
    orderDate: ts(),
    isUrgent: bool(),
    facilityId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An auditable decision record produced by the Equine Facility Operations Governor, gating operational actions.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    actionType: str(),
    rationale: str(),
    decidedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityRegistration = defineObject({
  apiName: "FacilityRegistration",
  displayName: "Facility Registration",
  pluralDisplayName: "Facility Registrations",
  description: "Official registration record for an equine-raising facility under ISIC 0142 taxonomy.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    isicCode: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationPhase = defineObject({
  apiName: "OperationPhase",
  displayName: "Operation Phase",
  pluralDisplayName: "Operation Phases",
  description: "A phase in the equine-operations lifecycle: advise, govern, phase-gate, commit, escalate, or hold.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHerdHasVeterinaryAppointment = defineLink({
  apiName: "herdHasVeterinaryAppointment",
  one: {
    object: objHerdRecord,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVeterinaryAppointment,
    metadata: {
      apiName: "appointments",
      displayName: "appointments",
      pluralDisplayName: "appointments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdId",
});

export const linkFacilityHasHerd = defineLink({
  apiName: "facilityHasHerd",
  one: {
    object: objFacilityRegistration,
    metadata: {
      apiName: "herdRecords",
      displayName: "herdRecords",
      pluralDisplayName: "herdRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHerdRecord,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkFacilityHasSupplyOrder = defineLink({
  apiName: "facilityHasSupplyOrder",
  one: {
    object: objFacilityRegistration,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkGovernorDecisionGatesOperationPhase = defineLink({
  apiName: "governorDecisionGatesOperationPhase",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "operationPhase",
      displayName: "operationPhase",
      pluralDisplayName: "operationPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationPhase,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkOperationPhaseHasSupplyOrder = defineLink({
  apiName: "operationPhaseHasSupplyOrder",
  one: {
    object: objOperationPhase,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "operationPhase",
      displayName: "operationPhase",
      pluralDisplayName: "operationPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionRegisterHerdCensus = defineCreateObjectAction({
  objectType: objHerdRecord,
  apiName: "register-herd-census",
  displayName: "Register Herd Census",
  description: "Updates the population count and welfare score for a herd record based on the latest census data.",
  status: "active",
  parameterConfiguration: {
    herdId: reqStr(),
    populationCount: reqInt(),
    breedingStatus: reqStr(),
    lastCensusDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVeterinaryVisit = defineCreateObjectAction({
  objectType: objVeterinaryAppointment,
  apiName: "schedule-veterinary-visit",
  displayName: "Schedule Veterinary Visit",
  description: "Creates a new veterinary appointment linked to a herd record with a specified procedure type and date.",
  status: "active",
  parameterConfiguration: {
    appointmentId: reqStr(),
    scheduledDate: reqTs(),
    procedureType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-procurement",
  displayName: "Submit Supply Procurement",
  description: "Places a new supply order for feed, medical supplies, or equipment under the current operation phase.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    category: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorRuling = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-ruling",
  displayName: "Record Governor Ruling",
  description: "Logs a governor decision (commit, escalate, or hold) with rationale for an operational action.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    actionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOperationPhase = defineCreateObjectAction({
  objectType: objOperationPhase,
  apiName: "advance-operation-phase",
  displayName: "Advance Operation Phase",
  description: "Transitions the current operation phase to the next stage in the advise-govern-phase-gate lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
