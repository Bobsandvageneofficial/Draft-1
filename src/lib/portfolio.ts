import { getActivityColorClasses } from '../styles/colors';

// Mock portfolio data layer - replace with real API calls later

export interface PortfolioSummary {
  totalBalanceUSD: number;
  bobsHoldings: number;
  solBalance: number;
  uncleNFTsCount: number;
}

export interface HoldingItem {
  asset: string;
  symbol: string;
  amount: number;
  price: number;
  value: number;
  change24h: number;
  icon?: string;
}

export interface ActivityItem {
  id: string;
  type: 'buy' | 'sell' | 'transfer' | 'stake';
  asset: string;
  amount: number;
  timestamp: Date;
  txHash: string;
  status: 'confirmed' | 'pending' | 'failed';
}

export interface SparklineData {
  timestamps: number[];
  values: number[];
}

// Mock data generators
const generateSparklineData = (): SparklineData => {
  const now = Date.now();
  const timestamps: number[] = [];
  const values: number[] = [];
  
  // Generate 7 days of hourly data
  for (let i = 168; i >= 0; i--) {
    timestamps.push(now - (i * 60 * 60 * 1000));
    // Generate realistic price movement
    const baseValue = 1000 + Math.sin(i / 24) * 200;
    const noise = (Math.random() - 0.5) * 100;
    values.push(Math.max(0, baseValue + noise));
  }
  
  return { timestamps, values };
};

const generateMockActivity = (): ActivityItem[] => {
  const activities: ActivityItem[] = [
    {
      id: '1',
      type: 'buy',
      asset: 'BOBS',
      amount: 1500000,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      txHash: '5KJp9X2vR8qN3mF7wE1cA9sT6uY4hB2nL8dG3kM1pQ7r',
      status: 'confirmed'
    },
    {
      id: '2',
      type: 'transfer',
      asset: 'SOL',
      amount: 0.5,
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      txHash: '8NmR4vT1qW9sE3xK7pL2cF6yH5jB9nM8dG1kQ4rP3tY2',
      status: 'confirmed'
    },
    {
      id: '3',
      type: 'buy',
      asset: 'Uncle NFT',
      amount: 1,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      txHash: '2FgH8kL3mN9pR1sT4vW7xY6zB5cE8jK1nM4qP7rS9tU3',
      status: 'confirmed'
    },
    {
      id: '4',
      type: 'sell',
      asset: 'BOBS',
      amount: 500000,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      txHash: '9QwE3rT5yU8iO1pA4sD7fG2hJ6kL9nM1xC4vB8nZ5mQ7',
      status: 'confirmed'
    },
    {
      id: '5',
      type: 'stake',
      asset: 'SOL',
      amount: 2.0,
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      txHash: '7VbN2mK5qW8eR1tY4uI9oP3aS6dF1gH8jL2nM9xC4vB7',
      status: 'confirmed'
    }
  ];
  
  return activities;
};

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export async function fetchPortfolioSummary(walletAddress: string): Promise<PortfolioSummary> {
  await delay(800); // Simulate network delay
  
  return {
    totalBalanceUSD: 12847.32,
    bobsHoldings: 2500000, // 2.5M BOBS
    solBalance: 15.7834,
    uncleNFTsCount: 3
  };
}

export async function fetchHoldings(walletAddress: string): Promise<HoldingItem[]> {
  await delay(600);
  
  return [
    {
      asset: 'Solana',
      symbol: 'SOL',
      amount: 15.7834,
      price: 240.50,
      value: 3795.85,
      change24h: 2.4,
      icon: '◎'
    },
    {
      asset: 'BOBS Token',
      symbol: 'BOBS',
      amount: 2500000,
      price: 0.003521,
      value: 8802.50,
      change24h: -1.2,
      icon: '🤖'
    },
    {
      asset: 'Uncle NFTs',
      symbol: 'UNCLE',
      amount: 3,
      price: 82.99,
      value: 248.97,
      change24h: 5.7,
      icon: '👨‍💼'
    }
  ];
}

export async function fetchSparklineData(walletAddress: string): Promise<SparklineData> {
  await delay(400);
  return generateSparklineData();
}

export async function fetchRecentActivity(walletAddress: string): Promise<ActivityItem[]> {
  await delay(500);
  return generateMockActivity();
}

// Utility functions for number formatting
export const formatCurrency = (amount: number, decimals: number = 2): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

export const formatNumber = (amount: number, decimals: number = 2): string => {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(decimals)}M`;
  } else if (amount >= 1000) {
    return `${(amount / 1000).toFixed(decimals)}K`;
  }
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const formatPercentage = (percentage: number): string => {
  const sign = percentage >= 0 ? '+' : '';
  return `${sign}${percentage.toFixed(2)}%`;
};

export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return `${diffInSeconds}s ago`;
  } else if (diffInSeconds < 3600) {
    return `${Math.floor(diffInSeconds / 60)}m ago`;
  } else if (diffInSeconds < 86400) {
    return `${Math.floor(diffInSeconds / 3600)}h ago`;
  } else {
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  }
};

export const shortenTxHash = (hash: string): string => {
  return `${hash.slice(0, 4)}...${hash.slice(-4)}`;
};