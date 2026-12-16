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

export namespace SekaiShushuDomain {
  export type PropertyKeys = 'canonicalCode' | 'domainId';

  export interface Links {
    readonly rustateStateMachineDomainItems: StateMachineDefinition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Canonical Code'
     */
    readonly canonicalCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Canonical Parent ID'
     */
    readonly domainId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SekaiShushuDomain, SekaiShushuDomain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SekaiShushuDomain.Props = keyof SekaiShushuDomain.Props,
  > = $Osdk.Instance<SekaiShushuDomain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SekaiShushuDomain.Props = keyof SekaiShushuDomain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SekaiShushuDomain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'oac.SekaiShushuDomain';
  primaryKeyApiName: 'domainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SekaiShushuDomain.ObjectSet;
    props: SekaiShushuDomain.Props;
    linksType: SekaiShushuDomain.Links;
    strictProps: SekaiShushuDomain.StrictProps;
    requiredProps: 'domainId';
    apiName: 'oac.SekaiShushuDomain';
    description: undefined;
    displayName: 'Sekai Shushu Domain';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      rustateStateMachineDomainItems: $ObjectMetadata.Link<StateMachineDefinition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'domainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Canonical Code'
       */
      canonicalCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Canonical Parent ID'
       */
      domainId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.oac.SekaiShushuDomain';
    status: 'ACTIVE';
    titleProperty: 'domainId';
    type: 'object';
    visibility: undefined;
  };
}

export const SekaiShushuDomain = {
  type: 'object',
  apiName: 'oac.SekaiShushuDomain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'domainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.oac.SekaiShushuDomain',
  },
} satisfies SekaiShushuDomain & { internalDoNotUseMetadata: { rid: string } } as SekaiShushuDomain;
