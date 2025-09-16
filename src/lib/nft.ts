import { getRarityColorClasses } from '../styles/colors';

// NFT minting and marketplace functionality

export interface MemeSubmission {
  id: string;
  title: string;
  caption: string;
  file: File;
  walletAddress: string;
  timestamp: Date;
  status: 'pending' | 'approved' | 'rejected';
  moderatorNotes?: string;
}

export interface NFTItem {
  id: string;
  tokenId: string;
  title: string;
  creator: string;
  creatorAddress: string;
  image: string;
  priceSOL: number;
  priceBOBS: number;
  rarity: 'common' | 'rare' | 'legendary';
  mintDate: Date;
  onChainLink: string;
}

export interface MerchItem {
  id: string;
  name: string;
  description: string;
  image: string;
  priceBOBS: number;
  priceUSD: number;
  category: 'apparel' | 'accessories' | 'collectibles';
  sizes?: string[];
  colors?: string[];
  inStock: number;
  lowStock: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  telegramHandle?: string;
  xHandle?: string;
  email?: string;
}

// Mock data generators
const generateMockNFTs = (): NFTItem[] => {
  return [
    {
      id: '1',
      tokenId: 'uncle_001',
      title: 'Uncle Pointing Meme',
      creator: 'MemeLord42',
      creatorAddress: '7xKXt...9rKvf',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceSOL: 0.5,
      priceBOBS: 142000,
      rarity: 'rare',
      mintDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      onChainLink: 'https://solscan.io/token/uncle_001'
    },
    {
      id: '2',
      tokenId: 'uncle_002',
      title: 'Winking Uncle',
      creator: 'CryptoArtist',
      creatorAddress: '9mNp2...4tYw',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceSOL: 0.8,
      priceBOBS: 227000,
      rarity: 'legendary',
      mintDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      onChainLink: 'https://solscan.io/token/uncle_002'
    },
    {
      id: '3',
      tokenId: 'uncle_003',
      title: 'Uncle Approves',
      creator: 'BOBSFan',
      creatorAddress: '3kLm8...7rQs',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceSOL: 0.3,
      priceBOBS: 85000,
      rarity: 'common',
      mintDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      onChainLink: 'https://solscan.io/token/uncle_003'
    },
    {
      id: '4',
      tokenId: 'uncle_004',
      title: 'Uncle Says HODL',
      creator: 'DiamondHands',
      creatorAddress: '5nRt6...2pKm',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceSOL: 0.6,
      priceBOBS: 170000,
      rarity: 'rare',
      mintDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      onChainLink: 'https://solscan.io/token/uncle_004'
    },
    {
      id: '5',
      tokenId: 'uncle_005',
      title: 'Uncle to the Moon',
      creator: 'MoonBoy',
      creatorAddress: '8qWe4...9tLp',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceSOL: 1.2,
      priceBOBS: 340000,
      rarity: 'legendary',
      mintDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      onChainLink: 'https://solscan.io/token/uncle_005'
    },
    {
      id: '6',
      tokenId: 'uncle_006',
      title: 'Uncle Vibes',
      creator: 'ChillArtist',
      creatorAddress: '2fGh7...5mNq',
      image: 'https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceSOL: 0.4,
      priceBOBS: 113000,
      rarity: 'common',
      mintDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      onChainLink: 'https://solscan.io/token/uncle_006'
    }
  ];
};

const generateMockMerch = (): MerchItem[] => {
  return [
    {
      id: '1',
      name: 'Uncle BOBS T-Shirt',
      description: 'Premium cotton tee with Uncle pointing design',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceBOBS: 35000,
      priceUSD: 29.99,
      category: 'apparel',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Black', 'White', 'Navy'],
      inStock: 47,
      lowStock: false
    },
    {
      id: '2',
      name: 'BOBS Coffee Mug',
      description: 'Start your day with Uncle\'s approval',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceBOBS: 18500,
      priceUSD: 15.99,
      category: 'accessories',
      colors: ['White', 'Black'],
      inStock: 8,
      lowStock: true
    },
    {
      id: '3',
      name: 'Uncle Sticker Pack',
      description: 'Set of 10 waterproof Uncle meme stickers',
      image: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceBOBS: 8500,
      priceUSD: 7.99,
      category: 'accessories',
      inStock: 156,
      lowStock: false
    },
    {
      id: '4',
      name: 'BOBS Hoodie',
      description: 'Cozy hoodie for true BOBS believers',
      image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceBOBS: 58000,
      priceUSD: 49.99,
      category: 'apparel',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Gray', 'Black', 'Navy'],
      inStock: 23,
      lowStock: false
    },
    {
      id: '5',
      name: 'Uncle Enamel Pin',
      description: 'Limited edition collectible pin',
      image: 'https://images.pexels.com/photos/6069108/pexels-photo-6069108.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceBOBS: 12500,
      priceUSD: 9.99,
      category: 'collectibles',
      inStock: 3,
      lowStock: true
    },
    {
      id: '6',
      name: 'BOBS Baseball Cap',
      description: 'Adjustable cap with embroidered Uncle logo',
      image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=400',
      priceBOBS: 28000,
      priceUSD: 24.99,
      category: 'apparel',
      colors: ['Black', 'Navy', 'White'],
      inStock: 34,
      lowStock: false
    }
  ];
};

const generateMockTeam = (): TeamMember[] => {
  return [
    {
      id: '1',
      name: 'Uncle Bob',
      role: 'Founder & Chief Meme Officer',
      bio: 'The original Uncle. Pointing the way to financial freedom.',
      avatar: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=200',
      telegramHandle: 'unclebob_bobs',
      xHandle: 'unclebob_bobs',
      email: 'uncle@bobsandvagene.com'
    },
    {
      id: '2',
      name: 'Sarah Chen',
      role: 'Lead Developer',
      bio: 'Building the future of meme-powered payments.',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      telegramHandle: 'sarahdev_bobs',
      xHandle: 'sarahdev_bobs',
      email: 'sarah@bobsandvagene.com'
    },
    {
      id: '3',
      name: 'Mike Rodriguez',
      role: 'Community Manager',
      bio: 'Spreading Uncle\'s wisdom across the metaverse.',
      avatar: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=200',
      telegramHandle: 'mike_bobs_cm',
      xHandle: 'mike_bobs_cm',
      email: 'mike@bobsandvagene.com'
    },
    {
      id: '4',
      name: 'Alex Thompson',
      role: 'Marketing Director',
      bio: 'Making $BOBS the most beloved meme token.',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
      telegramHandle: 'alex_bobs_mkt',
      xHandle: 'alex_bobs_mkt',
      email: 'alex@bobsandvagene.com'
    }
  ];
};

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export async function submitMemeForNFT(submission: Omit<MemeSubmission, 'id' | 'timestamp' | 'status'>): Promise<MemeSubmission> {
  await delay(1000);
  
  const newSubmission: MemeSubmission = {
    ...submission,
    id: `meme_${Date.now()}`,
    timestamp: new Date(),
    status: 'pending'
  };
  
  return newSubmission;
}

export async function fetchNFTMarketplace(sortBy: 'newest' | 'price' | 'popularity' = 'newest'): Promise<NFTItem[]> {
  await delay(800);
  
  const nfts = generateMockNFTs();
  
  switch (sortBy) {
    case 'price':
      return nfts.sort((a, b) => b.priceSOL - a.priceSOL);
    case 'popularity':
      return nfts.sort((a, b) => a.rarity === 'legendary' ? -1 : 1);
    case 'newest':
    default:
      return nfts.sort((a, b) => b.mintDate.getTime() - a.mintDate.getTime());
  }
}

export async function fetchMerchStore(): Promise<MerchItem[]> {
  await delay(600);
  return generateMockMerch();
}

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  await delay(400);
  return generateMockTeam();
}

export async function purchaseNFT(nftId: string, walletAddress: string): Promise<{ success: boolean; txHash?: string }> {
  await delay(2000);
  
  // Simulate random success/failure
  const success = Math.random() > 0.1; // 90% success rate
  
  if (success) {
    return {
      success: true,
      txHash: `${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`
    };
  } else {
    return { success: false };
  }
}

export async function mintNFT(submissionId: string, walletAddress: string): Promise<{ success: boolean; tokenId?: string; txHash?: string }> {
  await delay(3000);
  
  const success = Math.random() > 0.05; // 95% success rate
  
  if (success) {
    return {
      success: true,
      tokenId: `uncle_${Date.now()}`,
      txHash: `${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`
    };
  } else {
    return { success: false };
  }
}

// Utility functions
export const formatBOBS = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatSOL = (amount: number): string => {
  return amount.toFixed(2);
};

export const getRarityColor = (rarity: string): string => {
  switch (rarity) {
    case 'legendary':
      return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900';
    case 'rare':
      return 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900';
    case 'common':
    default:
      return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700';
  }
};

export const shortenAddress = (address: string): string => {
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
};