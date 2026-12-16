import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StateMachineDefinition } from './StateMachineDefinition.js';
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

export namespace RepositoryAnchor {
  export type PropertyKeys = 'org' | 'repoId' | 'verificationState';

  export interface Links {
    readonly rustateStateMachineGovernedRecords: StateMachineDefinition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Owned Organization'
     */
    readonly org: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Repository ID'
     */
    readonly repoId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Verification State'
     */
    readonly verificationState: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RepositoryAnchor, RepositoryAnchor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepositoryAnchor.Props = keyof RepositoryAnchor.Props,
  > = $Osdk.Instance<RepositoryAnchor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepositoryAnchor.Props = keyof RepositoryAnchor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RepositoryAnchor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'gov.RepositoryAnchor';
  primaryKeyApiName: 'repoId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RepositoryAnchor.ObjectSet;
    props: RepositoryAnchor.Props;
    linksType: RepositoryAnchor.Links;
    strictProps: RepositoryAnchor.StrictProps;
    requiredProps: 'repoId';
    apiName: 'gov.RepositoryAnchor';
    description: undefined;
    displayName: 'Repository Anchor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      rustateStateMachineGovernedRecords: $ObjectMetadata.Link<StateMachineDefinition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'repoId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Owned Organization'
       */
      org: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Repository ID'
       */
      repoId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verification State'
       */
      verificationState: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.gov.RepositoryAnchor';
    status: 'ACTIVE';
    titleProperty: 'repoId';
    type: 'object';
    visibility: undefined;
  };
}

export const RepositoryAnchor = {
  type: 'object',
  apiName: 'gov.RepositoryAnchor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'repoId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.gov.RepositoryAnchor',
  },
} satisfies RepositoryAnchor & { internalDoNotUseMetadata: { rid: string } } as RepositoryAnchor;
