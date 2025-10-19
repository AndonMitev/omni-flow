'use client';

import { createConfig, http, WagmiProvider as WagmiProviderBase } from 'wagmi';
import { base } from 'wagmi/chains';

const wagmiConfig = createConfig({
  chains: [base],
  transports: {
    [base.id]: http(),
  },
});

export default function WagmiProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WagmiProviderBase config={wagmiConfig}>{children}</WagmiProviderBase>;
}
