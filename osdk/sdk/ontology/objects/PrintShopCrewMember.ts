import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PressRunOrder } from './PressRunOrder.js';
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

export namespace PrintShopCrewMember {
  export type PropertyKeys =
    | 'certificationExpiry'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'provenanceVerified'
    | 'roleClassification'
    | 'shiftCapacityHours'
    | 'shokuninName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedPressRuns: PressRunOrder.ObjectSet;
    readonly operatingCrewMembers: ShopProvenanceRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificationExpiry'
     */
    readonly certificationExpiry: $PropType['timestamp'] | undefined;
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
     *   display name: 'ProvenanceVerified'
     */
    readonly provenanceVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoleClassification'
     */
    readonly roleClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftCapacityHours'
     */
    readonly shiftCapacityHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShokuninName'
     */
    readonly shokuninName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PrintShopCrewMember, PrintShopCrewMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrintShopCrewMember.Props = keyof PrintShopCrewMember.Props,
  > = $Osdk.Instance<PrintShopCrewMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrintShopCrewMember.Props = keyof PrintShopCrewMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PrintShopCrewMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PrintShopCrewMember';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PrintShopCrewMember.ObjectSet;
    props: PrintShopCrewMember.Props;
    linksType: PrintShopCrewMember.Links;
    strictProps: PrintShopCrewMember.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PrintShopCrewMember';
    description: 'A worker assigned to a print shop, with verified provenance and role classification.';
    displayName: 'Print Shop Crew Member';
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
      assignedPressRuns: $ObjectMetadata.Link<PressRunOrder, true>;
      operatingCrewMembers: $ObjectMetadata.Link<ShopProvenanceRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificationExpiry'
       */
      certificationExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ProvenanceVerified'
       */
      provenanceVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoleClassification'
       */
      roleClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftCapacityHours'
       */
      shiftCapacityHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShokuninName'
       */
      shokuninName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PrintShopCrewMember';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PrintShopCrewMember = {
  type: 'object',
  apiName: 'PrintShopCrewMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PrintShopCrewMember',
  },
} satisfies PrintShopCrewMember & { internalDoNotUseMetadata: { rid: string } } as PrintShopCrewMember;
