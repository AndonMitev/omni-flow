import NexusProvider from './NexusProvider';
import RainbowKitProvider from './RainbowKitProvider';
import ReactQueryProvider from './ReactQueryProvider';
import WagmiProvider from './WagmiProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <WagmiProvider>
        <RainbowKitProvider>{children}</RainbowKitProvider>
      </WagmiProvider>
    </ReactQueryProvider>
  );
}
