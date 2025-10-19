import { RainbowKitProvider as RainbowKitProviderBase } from '@rainbow-me/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';

export default function RainbowKitProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RainbowKitProviderBase>{children}</RainbowKitProviderBase>;
}
