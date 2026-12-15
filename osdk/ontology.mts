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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7322 under ADR-2608130100 and ADR-0093.",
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

export const objPrintShopCrewMember = defineObject({
  apiName: "PrintShopCrewMember",
  displayName: "Print Shop Crew Member",
  pluralDisplayName: "Print Shop Crew Members",
  description: "A worker assigned to a print shop, with verified provenance and role classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shokuninName: str(),
    roleClassification: str(),
    provenanceVerified: bool(),
    certificationExpiry: ts(),
    shiftCapacityHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressRunOrder = defineObject({
  apiName: "PressRunOrder",
  displayName: "Press Run Order",
  pluralDisplayName: "Press Run Orders",
  description: "A scheduled print job assigned to a press run, tracking material, quantity, and timeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobTitle: str(),
    paperStockGrade: str(),
    quantitySheets: int(),
    scheduledStartTime: ts(),
    estimatedCompletion: ts(),
    qualityTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainItem = defineObject({
  apiName: "SupplyChainItem",
  displayName: "Supply Chain Item",
  pluralDisplayName: "Supply Chain Items",
  description: "A consumable or material item tracked in the print shop supply inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    currentStockLevel: dbl(),
    reorderThreshold: dbl(),
    supplierReference: str(),
    lastRestockDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "An immutable audit record of a governor decision (approve, hold, escalate) in the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    invariantTriggered: str(),
    decisionTimestamp: ts(),
    humanApprovalRequired: bool(),
    pipelineStage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopProvenanceRecord = defineObject({
  apiName: "ShopProvenanceRecord",
  displayName: "Shop Provenance Record",
  pluralDisplayName: "Shop Provenance Records",
  description: "Provenance attestation for a print shop facility, ensuring traceability of equipment and location.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shopIdentifier: str(),
    equipmentRegistryHash: str(),
    provenanceAttested: bool(),
    attestationDate: ts(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToPressRun = defineLink({
  apiName: "assignedToPressRun",
  one: {
    object: objPrintShopCrewMember,
    metadata: {
      apiName: "assignedPressRuns",
      displayName: "assignedPressRuns",
      pluralDisplayName: "assignedPressRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressRunOrder,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsumesSupplyItem = defineLink({
  apiName: "consumesSupplyItem",
  one: {
    object: objPressRunOrder,
    metadata: {
      apiName: "consumedSupplyItems",
      displayName: "consumedSupplyItems",
      pluralDisplayName: "consumedSupplyItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainItem,
    metadata: {
      apiName: "consumedByPressRuns",
      displayName: "consumedByPressRuns",
      pluralDisplayName: "consumedByPressRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByDecision = defineLink({
  apiName: "governedByDecision",
  one: {
    object: objPressRunOrder,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "governingPressRuns",
      displayName: "governingPressRuns",
      pluralDisplayName: "governingPressRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesAtShop = defineLink({
  apiName: "operatesAtShop",
  one: {
    object: objPrintShopCrewMember,
    metadata: {
      apiName: "operatingCrewMembers",
      displayName: "operatingCrewMembers",
      pluralDisplayName: "operatingCrewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShopProvenanceRecord,
    metadata: {
      apiName: "operatedShop",
      displayName: "operatedShop",
      pluralDisplayName: "operatedShop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByProvenance = defineLink({
  apiName: "verifiedByProvenance",
  one: {
    object: objPressRunOrder,
    metadata: {
      apiName: "verifiedPressRuns",
      displayName: "verifiedPressRuns",
      pluralDisplayName: "verifiedPressRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShopProvenanceRecord,
    metadata: {
      apiName: "verifyingShopProvenance",
      displayName: "verifyingShopProvenance",
      pluralDisplayName: "verifyingShopProvenance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSchedulePressRun = defineCreateObjectAction({
  objectType: objPressRunOrder,
  apiName: "schedule-press-run",
  displayName: "Schedule Press Run",
  description: "Creates or updates a press run order with scheduling parameters, triggering the governor pipeline for approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobTitle: reqStr(),
    paperStockGrade: reqStr(),
    quantitySheets: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToRun = defineCreateObjectAction({
  objectType: objPrintShopCrewMember,
  apiName: "assign-crew-to-run",
  displayName: "Assign Crew to Press Run",
  description: "Assigns a verified crew member to a press run order, enforcing provenance and capacity invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shokuninName: reqStr(),
    roleClassification: reqStr(),
    provenanceVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerSupplyReorder = defineCreateObjectAction({
  objectType: objSupplyChainItem,
  apiName: "trigger-supply-reorder",
  displayName: "Trigger Supply Reorder",
  description: "Initiates a reorder when stock falls below threshold, coordinating with the press run schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    currentStockLevel: reqDbl(),
    reorderThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorHold = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "record-governor-hold",
  displayName: "Record Governor Hold",
  description: "Logs a hard hold decision when a non-overridable invariant is violated, blocking further pipeline progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    invariantTriggered: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestShopProvenance = defineCreateObjectAction({
  objectType: objShopProvenanceRecord,
  apiName: "attest-shop-provenance",
  displayName: "Attest Shop Provenance",
  description: "Records or renews a shop provenance attestation, required before any press run can be scheduled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shopIdentifier: reqStr(),
    equipmentRegistryHash: reqStr(),
    provenanceAttested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
