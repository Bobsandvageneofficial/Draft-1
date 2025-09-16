import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { useState, useCallback } from 'react';

interface WalletSafeReturn {
  connected: boolean;
  publicKey: string | null;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  connecting: boolean;
}

export function useWalletSafe(): WalletSafeReturn {
  const [mockConnected, setMockConnected] = useState(false);
  const [mockConnecting, setMockConnecting] = useState(false);
  
  // Mock public key for development
  const mockPublicKey = "7xKXt...9rKvf";

  try {
    // Try to use real wallet adapter
    const { 
      wallet,
      connected, 
      publicKey, 
      connect: walletConnect, 
      disconnect: walletDisconnect,
      connecting 
    } = useWallet();
    
    const { setVisible } = useWalletModal();

    const connect = useCallback(async () => {
      try {
        if (!wallet) {
          setVisible(true);
        } else if (walletConnect) {
          await walletConnect();
        }
      } catch (error) {
        console.error('Wallet connection failed:', error);
      }
    }, [wallet, walletConnect, setVisible]);

    const disconnect = useCallback(async () => {
      try {
        if (walletDisconnect) {
          await walletDisconnect();
        }
      } catch (error) {
        console.error('Wallet disconnection failed:', error);
      }
    }, [walletDisconnect]);

    return {
      connected,
      publicKey: publicKey ? `${publicKey.toString().slice(0, 4)}...${publicKey.toString().slice(-4)}` : null,
      connect,
      disconnect,
      connecting
    };
  } catch (error) {
    // Fallback to mock wallet for development
    console.warn('Wallet adapter not available, using mock wallet');
    
    const mockConnect = useCallback(async () => {
      setMockConnecting(true);
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMockConnected(true);
      setMockConnecting(false);
    }, []);

    const mockDisconnect = useCallback(async () => {
      setMockConnected(false);
    }, []);

    return {
      connected: mockConnected,
      publicKey: mockConnected ? mockPublicKey : null,
      connect: mockConnect,
      disconnect: mockDisconnect,
      connecting: mockConnecting
    };
  }
}