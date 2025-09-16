import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, ExternalLink, Wallet, DollarSign, Coins, Image } from 'lucide-react';
import { useWalletSafe } from '../hooks/useWalletSafe';
import { SkeletonLoader, SkeletonText } from './SkeletonLoader';
import { getColorClasses, getActivityColorClasses } from '../styles/colors';
import {
  fetchPortfolioSummary,
  fetchHoldings,
  fetchSparklineData,
  fetchRecentActivity,
  formatCurrency,
  formatNumber,
  formatPercentage,
  formatTimeAgo,
  shortenTxHash,
  type PortfolioSummary,
  type HoldingItem,
  type ActivityItem,
  type SparklineData
} from '../lib/portfolio';

export function PortfolioTracker() {
  const { connected, publicKey, connect } = useWalletSafe();
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [holdings, setHoldings] = useState<HoldingItem[]>([]);
  const [sparklineData, setSparklineData] = useState<SparklineData | null>(null);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (connected && publicKey) {
      loadPortfolioData();
    }
  }, [connected, publicKey]);

  const loadPortfolioData = async () => {
    if (!publicKey) return;
    
    setLoading(true);
    try {
      const [summaryData, holdingsData, sparklineData, activityData] = await Promise.all([
        fetchPortfolioSummary(publicKey),
        fetchHoldings(publicKey),
        fetchSparklineData(publicKey),
        fetchRecentActivity(publicKey)
      ]);

      setSummary(summaryData);
      setHoldings(holdingsData);
      setSparklineData(sparklineData);
      setActivity(activityData);
    } catch (error) {
      console.error('Failed to load portfolio data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'buy': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'sell': return <TrendingDown className="w-4 h-4 text-red-500" />;
      case 'transfer': return <ExternalLink className="w-4 h-4 text-blue-500" />;
      case 'stake': return <Coins className="w-4 h-4 text-purple-500" />;
      default: return <DollarSign className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActivityColor = (type: string) => {
    return getActivityColorClasses(type as 'buy' | 'sell' | 'transfer' | 'stake');
  };

  if (!connected) {
    return (
      <section id="portfolio" className={`py-20 ${getColorClasses.cardBg()}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${getColorClasses.surfaceGradient()}`}>
              <Wallet className={`w-12 h-12 ${getColorClasses.textMuted()}`} />
            </div>
            <h2 className={`text-3xl font-bold mb-4 ${getColorClasses.textPrimary()}`}>
              Portfolio Tracker
            </h2>
            <p className={`mb-8 max-w-md mx-auto ${getColorClasses.textSecondary()}`}>
              Connect your wallet to view your $BOBS holdings, portfolio performance, and transaction history.
            </p>
            <button
              onClick={connect}
              className={`px-8 py-4 rounded-xl font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl ${getColorClasses.primaryButton()}`}
            >
              Connect Wallet to View Portfolio
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className={`py-20 ${getColorClasses.cardBg()}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className={`text-3xl font-bold mb-2 ${getColorClasses.textPrimary()}`}>
            Portfolio Tracker
          </h2>
          <p className={getColorClasses.textSecondary()}>
            Track your $BOBS holdings and portfolio performance
          </p>
        </div>

        {/* Summary Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {loading || !summary ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
                <SkeletonLoader className="w-8 h-8 mb-4" variant="circular" />
                <SkeletonText lines={2} />
              </div>
            ))
          ) : (
            <>
              <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getColorClasses.successBg()}`}>
                    <DollarSign className={`w-4 h-4 ${getColorClasses.successText()}`} />
                  </div>
                  <h3 className={`text-sm font-medium ${getColorClasses.textSecondary()}`}>Total Balance</h3>
                </div>
                <p className={`text-2xl font-bold ${getColorClasses.textPrimary()}`}>
                  {formatCurrency(summary.totalBalanceUSD)}
                </p>
              </div>

              <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getColorClasses.primaryBg(100)}`}>
                    <span className="text-sm">🤖</span>
                  </div>
                  <h3 className={`text-sm font-medium ${getColorClasses.textSecondary()}`}>$BOBS Holdings</h3>
                </div>
                <p className={`text-2xl font-bold ${getColorClasses.textPrimary()}`}>
                  {formatNumber(summary.bobsHoldings, 0)}
                </p>
              </div>

              <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                    <span className="text-sm">◎</span>
                  </div>
                  <h3 className={`text-sm font-medium ${getColorClasses.textSecondary()}`}>SOL Balance</h3>
                </div>
                <p className={`text-2xl font-bold ${getColorClasses.textPrimary()}`}>
                  {summary.solBalance.toFixed(4)}
                </p>
              </div>

              <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Image className={`w-4 h-4 ${getColorClasses.primaryText()}`} />
                  </div>
                  <h3 className={`text-sm font-medium ${getColorClasses.textSecondary()}`}>Uncle NFTs</h3>
                </div>
                <p className={`text-2xl font-bold ${getColorClasses.textPrimary()}`}>
                  {summary.uncleNFTsCount}
                </p>
              </div>
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Holdings Table */}
          <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
            <h3 className={`text-xl font-semibold mb-6 ${getColorClasses.textPrimary()}`}>Holdings</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full" role="table" aria-label="Portfolio holdings">
                <thead>
                  <tr className={`border-b ${getColorClasses.cardBorder()}`}>
                    <th className={`text-left py-3 text-sm font-medium ${getColorClasses.textSecondary()}`} scope="col">
                      Asset
                    </th>
                    <th className={`text-right py-3 text-sm font-medium ${getColorClasses.textSecondary()}`} scope="col">
                      Amount
                    </th>
                    <th className={`text-right py-3 text-sm font-medium ${getColorClasses.textSecondary()}`} scope="col">
                      Price
                    </th>
                    <th className={`text-right py-3 text-sm font-medium ${getColorClasses.textSecondary()}`} scope="col">
                      Value
                    </th>
                    <th className={`text-right py-3 text-sm font-medium ${getColorClasses.textSecondary()}`} scope="col">
                      24h Δ%
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading || holdings.length === 0 ? (
                    Array.from({ length: 3 }).map((_, index) => (
                      <tr key={index} className={`border-b ${getColorClasses.cardBorder()}`}>
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <SkeletonLoader className="w-8 h-8" variant="circular" />
                            <SkeletonText lines={1} className="w-20" />
                          </div>
                        </td>
                        <td className="py-4 text-right"><SkeletonText lines={1} className="w-16 ml-auto" /></td>
                        <td className="py-4 text-right"><SkeletonText lines={1} className="w-16 ml-auto" /></td>
                        <td className="py-4 text-right"><SkeletonText lines={1} className="w-20 ml-auto" /></td>
                        <td className="py-4 text-right"><SkeletonText lines={1} className="w-12 ml-auto" /></td>
                      </tr>
                    ))
                  ) : (
                    holdings.map((holding, index) => (
                      <tr key={index} className={`border-b last:border-b-0 ${getColorClasses.cardBorder()}`}>
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${getColorClasses.surfaceGradient()}`}>
                              {holding.icon}
                            </div>
                            <div>
                              <div className={`font-medium ${getColorClasses.textPrimary()}`}>
                                {holding.symbol}
                              </div>
                              <div className={`text-sm ${getColorClasses.textMuted()}`}>
                                {holding.asset}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className={`py-4 text-right font-medium ${getColorClasses.textPrimary()}`}>
                          {formatNumber(holding.amount)}
                        </td>
                        <td className={`py-4 text-right ${getColorClasses.textSecondary()}`}>
                          {formatCurrency(holding.price)}
                        </td>
                        <td className={`py-4 text-right font-medium ${getColorClasses.textPrimary()}`}>
                          {formatCurrency(holding.value)}
                        </td>
                        <td className={`py-4 text-right font-medium ${
                          holding.change24h >= 0 
                            ? getColorClasses.successText()
                            : getColorClasses.errorText()
                        }`}>
                          {formatPercentage(holding.change24h)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 7-Day Chart & Recent Activity */}
          <div className="space-y-8">
            {/* 7-Day Sparkline */}
            <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
              <h3 className={`text-xl font-semibold mb-6 ${getColorClasses.textPrimary()}`}>
                7-Day Portfolio Performance
              </h3>
              
              {loading || !sparklineData ? (
                <SkeletonLoader className="w-full h-32" />
              ) : (
                <div className={`h-32 rounded-lg flex items-center justify-center ${getColorClasses.primaryGradient()} ${getColorClasses.primaryBorder()}`}>
                  <div className="text-center">
                    <TrendingUp className={`w-8 h-8 mx-auto mb-2 ${getColorClasses.primaryText()}`} />
                    <p className={`text-sm ${getColorClasses.textSecondary()}`}>
                      Sparkline Chart Placeholder
                    </p>
                    <p className={`text-xs ${getColorClasses.textMuted()}`}>
                      {sparklineData.values.length} data points
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className={`rounded-xl p-6 ${getColorClasses.surfaceGradient()}`}>
              <h3 className={`text-xl font-semibold mb-6 ${getColorClasses.textPrimary()}`}>
                Recent Activity
              </h3>
              
              <div className="space-y-4">
                {loading || activity.length === 0 ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className={`flex items-center gap-4 p-3 rounded-lg ${getColorClasses.cardBg()}`}>
                      <SkeletonLoader className="w-8 h-8" variant="circular" />
                      <div className="flex-1">
                        <SkeletonText lines={2} />
                      </div>
                      <SkeletonText lines={1} className="w-16" />
                    </div>
                  ))
                ) : (
                  activity.map((item) => (
                    <div key={item.id} className={`flex items-center gap-4 p-3 rounded-lg transition-colors duration-200 ${getColorClasses.cardBg()} ${getColorClasses.hover()}`}>
                      <div className="flex-shrink-0">
                        {getActivityIcon(item.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-medium capitalize ${getActivityColor(item.type)}`}>
                            {item.type}
                          </span>
                          <span className={`font-medium ${getColorClasses.textPrimary()}`}>
                            {formatNumber(item.amount)} {item.asset}
                          </span>
                        </div>
                        <div className={`flex items-center gap-2 text-sm ${getColorClasses.textMuted()}`}>
                          <span>{formatTimeAgo(item.timestamp)}</span>
                          <span>•</span>
                          <a
                            href={`https://solscan.io/tx/${item.txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`transition-colors duration-200 flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400`}
                          >
                            {shortenTxHash(item.txHash)}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <div className={`text-sm font-medium ${
                        item.status === 'confirmed' 
                          ? getColorClasses.successText()
                          : item.status === 'pending'
                          ? getColorClasses.warningText()
                          : getColorClasses.errorText()
                      }`}>
                        {item.status}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}