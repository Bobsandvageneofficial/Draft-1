import React, { useState } from 'react';
import { Layout } from './Layout';
import { Upload, Send, ShoppingCart, ExternalLink, Users, Palette, Store, UserCheck } from 'lucide-react';
import { 
  fetchNFTMarketplace, 
  fetchMerchStore, 
  fetchTeamMembers,
  submitMemeForNFT,
  purchaseNFT,
  type NFTItem,
  type MerchItem,
  type TeamMember,
  formatBOBS,
  formatSOL,
  getRarityColor,
  shortenAddress
} from '../lib/nft';
import { SkeletonLoader } from './SkeletonLoader';

export default function CommunityHub() {
  const [activeTab, setActiveTab] = useState<'memes' | 'nfts' | 'merch' | 'team'>('memes');
  const [nfts, setNfts] = useState<NFTItem[]>([]);
  const [merch, setMerch] = useState<MerchItem[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [memeFile, setMemeFile] = useState<File | null>(null);
  const [memeTitle, setMemeTitle] = useState('');
  const [memeCaption, setMemeCaption] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadTabData = async (tab: string) => {
    setLoading(true);
    try {
      switch (tab) {
        case 'nfts':
          const nftData = await fetchNFTMarketplace();
          setNfts(nftData);
          break;
        case 'merch':
          const merchData = await fetchMerchStore();
          setMerch(merchData);
          break;
        case 'team':
          const teamData = await fetchTeamMembers();
          setTeam(teamData);
          break;
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: 'memes' | 'nfts' | 'merch' | 'team') => {
    setActiveTab(tab);
    if (tab !== 'memes') {
      loadTabData(tab);
    }
  };

  const handleMemeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memeFile || !memeTitle.trim()) return;

    setSubmitting(true);
    try {
      await submitMemeForNFT({
        title: memeTitle,
        caption: memeCaption,
        file: memeFile,
        walletAddress: 'mock-wallet-address'
      });
      
      alert('Meme submitted successfully! Uncle will review it for NFT creation.');
      setMemeFile(null);
      setMemeTitle('');
      setMemeCaption('');
    } catch (error) {
      console.error('Failed to submit meme:', error);
      alert('Failed to submit meme. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNFTPurchase = async (nftId: string) => {
    try {
      const result = await purchaseNFT(nftId, 'mock-wallet-address');
      if (result.success) {
        alert(`NFT purchased successfully! Transaction: ${result.txHash}`);
        // Remove the purchased NFT from the list
        setNfts(prev => prev.filter(nft => nft.id !== nftId));
      } else {
        alert('Purchase failed. Please try again.');
      }
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    }
  };

  const tabs = [
    { id: 'memes', name: 'Create Memes', icon: <Palette className="w-5 h-5" /> },
    { id: 'nfts', name: 'NFT Marketplace', icon: <Store className="w-5 h-5" /> },
    { id: 'merch', name: 'Merch Store', icon: <ShoppingCart className="w-5 h-5" /> },
    { id: 'team', name: 'Meet the Team', icon: <Users className="w-5 h-5" /> }
  ];

  return (
    <Layout
      title="Community Hub | Create Memes, Buy NFTs, Shop Merch"
      description="Join the $BOBS community! Create memes for NFTs, shop the marketplace, buy official merch, and meet the team."
      canonicalUrl="https://bobsandvagene.com/community"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Community Hub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Welcome to the $BOBS community! Create memes for NFTs, shop the marketplace, 
            buy official merch, and connect with fellow believers.
          </p>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
          {activeTab === 'memes' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                NFT Meme Creator
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Submit your best Uncle memes for a chance to have them turned into NFTs! 
                Uncle approves all submissions personally.
              </p>
              
              <form onSubmit={handleMemeSubmit} className="max-w-2xl">
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload Meme Image
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-primary-500 transition-colors duration-200">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setMemeFile(e.target.files?.[0] || null)}
                      className="hidden"
                      id="meme-upload"
                    />
                    <label htmlFor="meme-upload" className="cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-400">
                        {memeFile ? memeFile.name : 'Click to upload or drag and drop'}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </label>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Meme Title
                  </label>
                  <input
                    type="text"
                    value={memeTitle}
                    onChange={(e) => setMemeTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Give your meme a catchy title"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Caption (Optional)
                  </label>
                  <textarea
                    value={memeCaption}
                    onChange={(e) => setMemeCaption(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Add a funny caption or context"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!memeFile || !memeTitle.trim() || submitting}
                  className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors duration-200"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Submit for NFT Review'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'nfts' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Uncle NFT Marketplace
              </h2>
              
              {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <SkeletonLoader className="w-full h-48 mb-4" />
                      <SkeletonLoader className="w-3/4 h-4 mb-2" />
                      <SkeletonLoader className="w-1/2 h-4" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {nfts.map((nft) => (
                    <div key={nft.id} className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
                      <img
                        src={nft.image}
                        alt={nft.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {nft.title}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(nft.rarity)}`}>
                            {nft.rarity}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          by {nft.creator}
                        </p>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-lg font-bold text-gray-900 dark:text-white">
                              {formatSOL(nft.priceSOL)} SOL
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {formatBOBS(nft.priceBOBS)} BOBS
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleNFTPurchase(nft.id)}
                          className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Buy Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'merch' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Official $BOBS Merch
              </h2>
              
              {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <SkeletonLoader className="w-full h-48 mb-4" />
                      <SkeletonLoader className="w-3/4 h-4 mb-2" />
                      <SkeletonLoader className="w-1/2 h-4" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {merch.map((item) => (
                    <div key={item.id} className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-lg font-bold text-gray-900 dark:text-white">
                              {formatBOBS(item.priceBOBS)} BOBS
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              ${item.priceUSD}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm ${item.lowStock ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                              {item.inStock} in stock
                            </div>
                            {item.lowStock && (
                              <div className="text-xs text-red-500">Low stock!</div>
                            )}
                          </div>
                        </div>
                        <button
                          disabled={item.inStock === 0}
                          className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          {item.inStock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'team' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Meet the Team
              </h2>
              
              {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="text-center">
                      <SkeletonLoader className="w-24 h-24 mx-auto mb-4" variant="circular" />
                      <SkeletonLoader className="w-3/4 h-4 mx-auto mb-2" />
                      <SkeletonLoader className="w-1/2 h-4 mx-auto" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {team.map((member) => (
                    <div key={member.id} className="text-center">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                      />
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm text-primary-600 dark:text-primary-400 mb-3">
                        {member.role}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {member.bio}
                      </p>
                      <div className="flex justify-center gap-3">
                        {member.telegramHandle && (
                          <a
                            href={`https://t.me/${member.telegramHandle}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-blue-500 transition-colors duration-200"
                            title="Telegram"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                            </svg>
                          </a>
                        )}
                        {member.xHandle && (
                          <a
                            href={`https://x.com/${member.xHandle}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                            title="X (Twitter)"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}