'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Wallet,
  ChevronDown,
  LogOut,
  Copy,
  ExternalLink,
  Check,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function ConnectWalletButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== 'loading';
        const connected =
          ready &&
          account &&
          chain &&
          (!authenticationStatus || authenticationStatus === 'authenticated');

        const handleCopyAddress = () => {
          if (account?.address) {
            navigator.clipboard.writeText(account.address);
            setCopied(true);
            toast.success('Address copied!');
            setTimeout(() => setCopied(false), 2000);
          }
        };

        return (
          <div
            {...(!ready && {
              'aria-hidden': 'true',
              style: {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              // Not connected state
              if (!connected) {
                return (
                  <Button
                    onClick={openConnectModal}
                    size='sm'
                    className={`gap-2 ${className}`}
                  >
                    <Wallet className='h-4 w-4' />
                    Connect Wallet
                  </Button>
                );
              }

              // Wrong network state
              if (chain.unsupported) {
                return (
                  <Button
                    onClick={openChainModal}
                    variant='destructive'
                    size='sm'
                    className={`gap-2 ${className}`}
                  >
                    <Wallet className='h-4 w-4' />
                    Wrong Network
                  </Button>
                );
              }

              // Connected state
              return (
                <div className='flex gap-2'>
                  {/* Chain Selector */}
                  <Button
                    onClick={openChainModal}
                    variant='outline'
                    size='sm'
                    className='gap-2'
                  >
                    {chain.hasIcon && chain.iconUrl && (
                      <div className='relative w-4 h-4 rounded-full overflow-hidden'>
                        <img
                          alt={chain.name ?? 'Chain icon'}
                          src={chain.iconUrl}
                          className='w-full h-full'
                        />
                      </div>
                    )}
                    <span className='hidden sm:inline'>{chain.name}</span>
                    <ChevronDown className='h-3 w-3 ml-1' />
                  </Button>

                  {/* Account Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        onClick={openAccountModal}
                        className={`gap-2 ${className}`}
                        size='sm'
                      >
                        <Wallet className='h-4 w-4' />
                        <span className='hidden sm:inline'>
                          {account.displayName}
                        </span>
                        {account.displayBalance && (
                          <span className='hidden md:inline text-xs opacity-75'>
                            {account.displayBalance}
                          </span>
                        )}
                        <ChevronDown className='h-3 w-3 ml-1' />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end' className='w-56'>
                      <DropdownMenuLabel className='font-normal'>
                        <div className='flex flex-col gap-1'>
                          <p className='text-xs font-medium text-muted-foreground'>
                            Account
                          </p>
                          <p className='text-sm font-semibold break-all'>
                            {account.displayName}
                          </p>
                        </div>
                      </DropdownMenuLabel>

                      {account.displayBalance && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel className='font-normal'>
                            <p className='text-xs text-muted-foreground'>
                              Balance
                            </p>
                            <p className='text-sm font-semibold'>
                              {account.displayBalance}
                            </p>
                          </DropdownMenuLabel>
                        </>
                      )}

                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={handleCopyAddress}
                        className='cursor-pointer'
                      >
                        {copied ? (
                          <>
                            <Check className='h-4 w-4 mr-2' />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className='h-4 w-4 mr-2' />
                            Copy Address
                          </>
                        )}
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={openAccountModal}
                        className='cursor-pointer'
                      >
                        <ExternalLink className='h-4 w-4 mr-2' />
                        Manage Account
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={openAccountModal}
                        variant='destructive'
                        className='cursor-pointer text-destructive focus:text-destructive'
                      >
                        <LogOut className='h-4 w-4 mr-2' />
                        Disconnect
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
