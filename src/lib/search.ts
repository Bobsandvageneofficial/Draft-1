// Mock search API and data structures

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: 'pages' | 'docs' | 'nfts' | 'memes';
  url: string;
  thumbnail?: string;
}

export interface SearchResponse {
  results: SearchResult[];
  totalCount: number;
  categories: {
    pages: SearchResult[];
    docs: SearchResult[];
    nfts: SearchResult[];
    memes: SearchResult[];
  };
}

// Mock search data
const mockSearchData: SearchResult[] = [
  // Pages
  {
    id: 'page-home',
    title: 'Home - Buy $BOBS',
    description: 'Main page with $BOBS token information and safe buy module',
    category: 'pages',
    url: '/'
  },
  {
    id: 'page-about',
    title: 'About $BOBS + FAQ',
    description: 'Learn about the meme origin, vision, and frequently asked questions',
    category: 'pages',
    url: '/about'
  },
  {
    id: 'page-tokenomics',
    title: 'Tokenomics + Docs',
    description: 'Token allocation, vesting schedule, and technical documentation',
    category: 'pages',
    url: '/tokenomics'
  },
  {
    id: 'page-utility',
    title: 'Utility & Roadmap',
    description: 'Development roadmap from meme token to payment infrastructure',
    category: 'pages',
    url: '/utility'
  },
  {
    id: 'page-community',
    title: 'Community Hub',
    description: 'Create memes, buy NFTs, shop merch, and meet the team',
    category: 'pages',
    url: '/community'
  },
  {
    id: 'page-portfolio',
    title: 'Portfolio Tracker',
    description: 'Track your $BOBS holdings and portfolio performance',
    category: 'pages',
    url: '/#portfolio'
  },
  {
    id: 'page-buy',
    title: 'Safe Buy $BOBS',
    description: 'Secure $BOBS purchase with verified contract address',
    category: 'pages',
    url: '/#buy'
  },

  // Docs
  {
    id: 'doc-litepaper',
    title: 'Litepaper Download',
    description: 'Comprehensive project overview and technical specifications',
    category: 'docs',
    url: '/tokenomics'
  },
  {
    id: 'doc-contract',
    title: 'Contract Address',
    description: 'Verified $BOBS token contract on Solana blockchain',
    category: 'docs',
    url: '/tokenomics'
  },
  {
    id: 'doc-vesting',
    title: 'Vesting Schedule',
    description: 'Token unlock schedule for team, treasury, and marketing allocations',
    category: 'docs',
    url: '/tokenomics'
  },
  {
    id: 'doc-roadmap',
    title: 'Development Roadmap',
    description: 'Three-phase evolution from meme to stablecoin infrastructure',
    category: 'docs',
    url: '/utility'
  },
  {
    id: 'doc-security',
    title: 'Security Information',
    description: 'LP locks, contract ownership, and security measures',
    category: 'docs',
    url: '/tokenomics'
  },

  // NFTs
  {
    id: 'nft-uncle-pointing',
    title: 'Uncle Pointing Meme',
    description: 'Rare Uncle NFT by MemeLord42 - 0.5 SOL',
    category: 'nfts',
    url: '/community',
    thumbnail: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'nft-winking-uncle',
    title: 'Winking Uncle',
    description: 'Legendary Uncle NFT by CryptoArtist - 0.8 SOL',
    category: 'nfts',
    url: '/community',
    thumbnail: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'nft-uncle-approves',
    title: 'Uncle Approves',
    description: 'Common Uncle NFT by BOBSFan - 0.3 SOL',
    category: 'nfts',
    url: '/community',
    thumbnail: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'nft-uncle-hodl',
    title: 'Uncle Says HODL',
    description: 'Rare Uncle NFT by DiamondHands - 0.6 SOL',
    category: 'nfts',
    url: '/community',
    thumbnail: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 'nft-uncle-moon',
    title: 'Uncle to the Moon',
    description: 'Legendary Uncle NFT by MoonBoy - 1.2 SOL',
    category: 'nfts',
    url: '/community',
    thumbnail: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=100'
  },

  // Memes
  {
    id: 'meme-plz-send',
    title: 'plz send bobs and vagene',
    description: 'The original meme that started it all - internet culture classic',
    category: 'memes',
    url: '/about'
  },
  {
    id: 'meme-uncle-pointing',
    title: 'Uncle Pointing Template',
    description: 'Popular meme template featuring Uncle pointing at text',
    category: 'memes',
    url: '/community'
  },
  {
    id: 'meme-do-you-accept',
    title: 'do you accept $BOBS as payment?',
    description: 'Future vision meme about $BOBS payment adoption',
    category: 'memes',
    url: '/'
  },
  {
    id: 'meme-imagine-chaos',
    title: 'Soon. Imagine the chaos.',
    description: 'Response to payment questions - embracing the absurdity',
    category: 'memes',
    url: '/about'
  },
  {
    id: 'meme-uncle-approves',
    title: 'Uncle Approves',
    description: 'Approval meme for community decisions and milestones',
    category: 'memes',
    url: '/community'
  },
  {
    id: 'meme-paying-rent',
    title: 'Imagine paying rent in $BOBS',
    description: 'Vision meme about future real-world utility',
    category: 'memes',
    url: '/about'
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock search API function
export async function searchContent(query: string): Promise<SearchResponse> {
  await delay(300); // Simulate network delay
  
  if (!query.trim()) {
    return {
      results: [],
      totalCount: 0,
      categories: {
        pages: [],
        docs: [],
        nfts: [],
        memes: []
      }
    };
  }

  const searchTerm = query.toLowerCase().trim();
  
  // Filter results based on query
  const filteredResults = mockSearchData.filter(item => 
    item.title.toLowerCase().includes(searchTerm) ||
    item.description.toLowerCase().includes(searchTerm)
  );

  // Sort by relevance (title matches first, then description matches)
  const sortedResults = filteredResults.sort((a, b) => {
    const aTitle = a.title.toLowerCase().includes(searchTerm);
    const bTitle = b.title.toLowerCase().includes(searchTerm);
    
    if (aTitle && !bTitle) return -1;
    if (!aTitle && bTitle) return 1;
    return 0;
  });

  // Limit to top 20 results
  const results = sortedResults.slice(0, 20);

  // Categorize results
  const categories = {
    pages: results.filter(r => r.category === 'pages'),
    docs: results.filter(r => r.category === 'docs'),
    nfts: results.filter(r => r.category === 'nfts'),
    memes: results.filter(r => r.category === 'memes')
  };

  return {
    results,
    totalCount: results.length,
    categories
  };
}

// Category display names and icons
export const categoryConfig = {
  pages: {
    name: 'Pages',
    icon: '📄',
    color: 'text-blue-600 dark:text-blue-400'
  },
  docs: {
    name: 'Documentation',
    icon: '📚',
    color: 'text-green-600 dark:text-green-400'
  },
  nfts: {
    name: 'NFTs',
    icon: '🖼️',
    color: 'text-purple-600 dark:text-purple-400'
  },
  memes: {
    name: 'Memes',
    icon: '😂',
    color: 'text-yellow-600 dark:text-yellow-400'
  }
} as const;

// Helper function to get category config
export function getCategoryConfig(category: string) {
  return categoryConfig[category as keyof typeof categoryConfig] || {
    name: category,
    icon: '📄',
    color: 'text-gray-600 dark:text-gray-400'
  };
}