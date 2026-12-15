export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0142" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-014-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.equinefacilityoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0142" as const;
export const ONTOLOGY_DISPLAY_NAME = "Equine Facility Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev. 4 0142 (Raising of horses and other equines) covering herd management, veterinary scheduling, supply procurement, and governor-gated operational decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/equine-facility-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HerdRecord": "herdId",
  "VeterinaryAppointment": "appointmentId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId",
  "FacilityRegistration": "facilityId",
  "OperationPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-herd-census": {
    "objectType": "HerdRecord",
    "primaryKey": "herdId"
  },
  "schedule-veterinary-visit": {
    "objectType": "VeterinaryAppointment",
    "primaryKey": "appointmentId"
  },
  "submit-supply-procurement": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "record-governor-ruling": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "advance-operation-phase": {
    "objectType": "OperationPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
