import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrintShopCrewMember } from './PrintShopCrewMember.js';
import type { SupplyChainItem } from './SupplyChainItem.js';
import type { GovernorDecisionRecord } from './GovernorDecisionRecord.js';
import type { ShopProvenanceRecord } from './ShopProvenanceRecord.js';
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

export namespace PressRunOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedCompletion'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobTitle'
    | 'paperStockGrade'
    | 'qualityTier'
    | 'quantitySheets'
    | 'scheduledStartTime'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCrewMembers: $SingleLinkAccessor<PrintShopCrewMember>;
    readonly consumedSupplyItems: SupplyChainItem.ObjectSet;
    readonly governedDecisions: GovernorDecisionRecord.ObjectSet;
    readonly verifiedPressRuns: ShopProvenanceRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedCompletion'
     */
    readonly estimatedCompletion: $PropType['timestamp'] | undefined;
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
     *   display name: 'JobTitle'
     */
    readonly jobTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperStockGrade'
     */
    readonly paperStockGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityTier'
     */
    readonly qualityTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantitySheets'
     */
    readonly quantitySheets: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStartTime'
     */
    readonly scheduledStartTime: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PressRunOrder, PressRunOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PressRunOrder.Props = keyof PressRunOrder.Props,
  > = $Osdk.Instance<PressRunOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PressRunOrder.Props = keyof PressRunOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PressRunOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PressRunOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PressRunOrder.ObjectSet;
    props: PressRunOrder.Props;
    linksType: PressRunOrder.Links;
    strictProps: PressRunOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PressRunOrder';
    description: 'A scheduled print job assigned to a press run, tracking material, quantity, and timeline.';
    displayName: 'Press Run Order';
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
      assignedCrewMembers: $ObjectMetadata.Link<PrintShopCrewMember, false>;
      consumedSupplyItems: $ObjectMetadata.Link<SupplyChainItem, true>;
      governedDecisions: $ObjectMetadata.Link<GovernorDecisionRecord, true>;
      verifiedPressRuns: $ObjectMetadata.Link<ShopProvenanceRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedCompletion'
       */
      estimatedCompletion: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'JobTitle'
       */
      jobTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperStockGrade'
       */
      paperStockGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityTier'
       */
      qualityTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantitySheets'
       */
      quantitySheets: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStartTime'
       */
      scheduledStartTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.PressRunOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PressRunOrder = {
  type: 'object',
  apiName: 'PressRunOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PressRunOrder',
  },
} satisfies PressRunOrder & { internalDoNotUseMetadata: { rid: string } } as PressRunOrder;
