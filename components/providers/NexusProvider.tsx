'use client';

import { NexusProvider as NexusProviderBase } from '@avail-project/nexus-widgets';

export default function NexusProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NexusProviderBase
      config={{
        debug: true,
        network: 'mainnet',
      }}
    >
      {children}
    </NexusProviderBase>
  );
}
