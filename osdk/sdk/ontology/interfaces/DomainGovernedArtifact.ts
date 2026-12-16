import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

import type {
  InterfaceDefinition as $InterfaceDefinition,
  InterfaceMetadata as $InterfaceMetadata,
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export type OsdkObjectLinks$DomainGovernedArtifact = {};

export namespace DomainGovernedArtifact {
  export type PropertyKeys = 'egressPermitted' | 'executionMode' | 'governanceStatus' | 'validationDigest';

  export interface Props {
    /**
     * (no ontology metadata)
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     * (no ontology metadata)
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     * (no ontology metadata)
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     * (no ontology metadata)
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DomainGovernedArtifact, DomainGovernedArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DomainGovernedArtifact.Props = keyof DomainGovernedArtifact.Props,
  > = $Osdk.Instance<DomainGovernedArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DomainGovernedArtifact.Props = keyof DomainGovernedArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DomainGovernedArtifact extends $InterfaceDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'interface';
  apiName: 'gov.DomainGovernedArtifact';
  __DefinitionMetadata?: {
    objectSet: DomainGovernedArtifact.ObjectSet;
    props: DomainGovernedArtifact.Props;
    linksType: OsdkObjectLinks$DomainGovernedArtifact;
    strictProps: DomainGovernedArtifact.StrictProps;
    apiName: 'gov.DomainGovernedArtifact';
    description: 'Canonical governed artifact interface imported from west-manifest governance-core.';
    displayName: 'DomainGovernedArtifact';
    implementedBy: [];
    implements: [];
    links: {};
    properties: {
      /**
       * (no ontology metadata)
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       * (no ontology metadata)
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       * (no ontology metadata)
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       * (no ontology metadata)
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.interface.gov.DomainGovernedArtifact';
    type: 'interface';
  };
}

export const DomainGovernedArtifact = {
  type: 'interface',
  apiName: 'gov.DomainGovernedArtifact',
  osdkMetadata: $osdkMetadata,
  internalDoNotUseMetadata: {
    rid: 'ri.interface.gov.DomainGovernedArtifact',
  },
} satisfies DomainGovernedArtifact & { internalDoNotUseMetadata: { rid: string } } as DomainGovernedArtifact;
