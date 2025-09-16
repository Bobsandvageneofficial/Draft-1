import React from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { useWalletSafe } from '../hooks/useWalletSafe';
import { getColorClasses } from '../styles/colors';

export function WalletButton() {
  const { connected, publicKey, connect, disconnect, connecting } = useWalletSafe();

  if (connected && publicKey) {
    return (
      <div className="flex items-center gap-2">
        <div className={`hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${getColorClasses.successBg()} ${getColorClasses.successText()}`} title={`Connected: ${publicKey}`}>
          <Wallet size={16} aria-hidden="true" />
          <span>{publicKey}</span>
        </div>
        <button
          onClick={disconnect}
          className={`p-2 rounded-lg transition-colors duration-200 focus-visible min-h-[44px] min-w-[44px] flex items-center justify-center ${getColorClasses.textMuted()} hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20`}
          title="Disconnect Wallet"
          aria-label="Disconnect wallet"
        >
          <LogOut size={18} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connect}
      disabled={connecting}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 text-sm focus-visible min-h-[44px] ${getColorClasses.primaryButton()} disabled:bg-primary-400`}
      aria-label={connecting ? "Connecting wallet..." : "Connect wallet"}
    >
      <Wallet size={16} aria-hidden="true" />
      {connecting ? 'Connecting...' : 'Connect Wallet'}
    </button>
  );
}