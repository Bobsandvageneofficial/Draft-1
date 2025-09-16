import React from 'react';
import { Layout } from '../components/Layout';
import { Shield, Copy, Check, ExternalLink, TrendingUp, Zap, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { PortfolioTracker } from "../components/PortfolioTracker";
import { BOBS } from '../config';

export default function Home() {
  const [copiedCA, setCopiedCA] = useState(false);
  const [slippage, setSlippage] = useState('1');

  const copyContractAddress = async () => {
    try {
      await navigator.clipboard.writeText(BOBS.CONTRACT_ADDRESS);
      setCopiedCA(true);
      setTimeout(() => setCopiedCA(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            plz send bobs and vagene
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            From meme culture to payment revolution. $BOBS bridges humor and functionality 
            with real-world utility on Solana.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#buy"
              className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Buy $BOBS Now
            </a>
            <a
              href="/about"
              className="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-xl font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Buy Section */}
      <section id="buy" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Safe Buy $BOBS
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Secure your $BOBS tokens with our verified contract address and safe buying interface.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-8 border border-gray-200 dark:border-gray-600">
            {/* Contract Address */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Contract Address (Verified)
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm text-gray-900 dark:text-white break-all">
                  {BOBS.CONTRACT_ADDRESS}
                </div>
                <button
                  onClick={copyContractAddress}
                  className="px-4 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200 flex items-center gap-2 flex-shrink-0"
                  title="Copy contract address"
                >
                  {copiedCA ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span className="hidden sm:inline">
                    {copiedCA ? 'Copied!' : 'Copy'}
                  </span>
                </button>
              </div>
              <div className="flex items-center gap-2 mt-2 text-sm text-green-600 dark:text-green-400">
                <Shield className="w-4 h-4" />
                <span>Verified on Solscan</span>
              </div>
            </div>

            {/* Slippage Setting */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Slippage Tolerance
              </label>
              <div className="flex gap-2">
                {['0.5', '1', '2', '5'].map((value) => (
                  <button
                    key={value}
                    onClick={() => setSlippage(value)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      slippage === value
                        ? 'bg-primary-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {value}%
                  </button>
                ))}
              </div>
            </div>

            {/* Jupiter Iframe Placeholder */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-600 min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Jupiter Swap Interface
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Secure token swap powered by Jupiter aggregator
                </p>
                <div className="text-sm text-gray-500 dark:text-gray-500">
                  Slippage: {slippage}% | Contract: {BOBS.CONTRACT_ADDRESS.slice(0, 8)}...
                </div>
              </div>
            </div>

            {/* Warning */}
            <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Always verify the contract address before buying.</strong> Only use official links. 
                No admin will DM you first. DYOR and trade responsibly.
              </div>
            </div>
          </div>
        </div>
      </section>

      <PortfolioTracker />
    </Layout>
  );
}