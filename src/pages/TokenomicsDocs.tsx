import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Copy, Check, Download, Shield, ExternalLink, Info } from 'lucide-react';
import { BOBS, LINKS } from '../config';

interface AllocationData {
  label: string;
  percentage: number;
  color: string;
  description: string;
}

interface VestingData {
  category: string;
  allocation: string;
  cliff: string;
  vesting: string;
  description: string;
}

export function TokenomicsDocs() {
  const [copiedCA, setCopiedCA] = useState(false);
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  const copyContractAddress = async () => {
    try {
      await navigator.clipboard.writeText(BOBS.CONTRACT_ADDRESS);
      setCopiedCA(true);
      setTimeout(() => setCopiedCA(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const allocationData: AllocationData[] = [
    {
      label: 'Community',
      percentage: 40,
      color: '#3b82f6',
      description: 'Community rewards, airdrops, and ecosystem growth'
    },
    {
      label: 'Liquidity',
      percentage: 25,
      color: '#10b981',
      description: 'DEX liquidity pools and market making'
    },
    {
      label: 'Team',
      percentage: 15,
      color: '#f59e0b',
      description: 'Core team allocation with vesting schedule'
    },
    {
      label: 'Treasury',
      percentage: 10,
      color: '#8b5cf6',
      description: 'Development fund and operational expenses'
    },
    {
      label: 'Marketing',
      percentage: 10,
      color: '#ef4444',
      description: 'Marketing campaigns and partnerships'
    }
  ];

  const vestingData: VestingData[] = [
    {
      category: 'Team',
      allocation: '15%',
      cliff: '12 months',
      vesting: '24 months linear',
      description: 'Core contributors and advisors'
    },
    {
      category: 'Treasury',
      allocation: '10%',
      cliff: '6 months',
      vesting: '36 months linear',
      description: 'Development and operations fund'
    },
    {
      category: 'Marketing',
      allocation: '10%',
      cliff: '3 months',
      vesting: '18 months linear',
      description: 'Growth and partnership initiatives'
    },
    {
      category: 'Community',
      allocation: '40%',
      cliff: 'No cliff',
      vesting: 'Immediate + rewards',
      description: 'Available for community programs'
    }
  ];

  // Calculate cumulative percentages for donut chart
  let cumulativePercentage = 0;
  const segments = allocationData.map(item => {
    const startAngle = cumulativePercentage * 3.6; // Convert percentage to degrees
    cumulativePercentage += item.percentage;
    const endAngle = cumulativePercentage * 3.6;
    return {
      ...item,
      startAngle,
      endAngle
    };
  });

  // SVG path generator for donut segments
  const createPath = (startAngle: number, endAngle: number, innerRadius: number, outerRadius: number) => {
    const startAngleRad = (startAngle - 90) * (Math.PI / 180);
    const endAngleRad = (endAngle - 90) * (Math.PI / 180);
    
    const x1 = 150 + outerRadius * Math.cos(startAngleRad);
    const y1 = 150 + outerRadius * Math.sin(startAngleRad);
    const x2 = 150 + outerRadius * Math.cos(endAngleRad);
    const y2 = 150 + outerRadius * Math.sin(endAngleRad);
    
    const x3 = 150 + innerRadius * Math.cos(endAngleRad);
    const y3 = 150 + innerRadius * Math.sin(endAngleRad);
    const x4 = 150 + innerRadius * Math.cos(startAngleRad);
    const y4 = 150 + innerRadius * Math.sin(startAngleRad);
    
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return `M ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4} Z`;
  };

  return (
    <Layout
      title="Tokenomics + Docs | $BOBS Token Allocation & Documentation"
      description="Transparent $BOBS tokenomics with donut chart allocation, vesting schedule, contract verification, and comprehensive documentation."
      canonicalUrl="https://bobsandvagene.com/tokenomics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Tokenomics + Docs
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Transparent allocation, sustainable economics, and comprehensive documentation 
            for the $BOBS ecosystem.
          </p>
        </div>

        {/* Donut Chart and Legend */}
        <section className="mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Token Allocation
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Donut Chart */}
              <div className="flex justify-center">
                <div className="relative">
                  <svg width="300" height="300" viewBox="0 0 300 300" className="transform -rotate-90" role="img" aria-labelledby="donut-chart-title">
                    <title id="donut-chart-title">BOBS Token Allocation Donut Chart</title>
                    {segments.map((segment, index) => (
                      <path
                        key={segment.label}
                        d={createPath(segment.startAngle, segment.endAngle, 60, 120)}
                        fill={segment.color}
                        className={`transition-all duration-200 cursor-pointer focus-visible ${
                          hoveredSegment === segment.label ? 'opacity-80 transform scale-105' : 'opacity-100'
                        }`}
                        onMouseEnter={() => setHoveredSegment(segment.label)}
                        onMouseLeave={() => setHoveredSegment(null)}
                        role="button"
                        aria-label={`${segment.label}: ${segment.percentage}%`}
                        tabIndex={0}
                      />
                    ))}
                  </svg>
                  
                  {/* Center Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white" aria-label="Total supply">
                        1B
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Total Supply
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-4">
                {allocationData.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-colors duration-200 cursor-pointer focus-visible ${
                      hoveredSegment === item.label 
                        ? 'bg-gray-50 dark:bg-gray-700' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                    onMouseEnter={() => setHoveredSegment(item.label)}
                    onMouseLeave={() => setHoveredSegment(null)}
                    role="button"
                    tabIndex={0}
                    aria-label={`${item.label}: ${item.percentage}% - ${item.description}`}
                  >
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {item.label}
                        </span>
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          {item.percentage}%
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Vesting Schedule */}
        <section className="mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Vesting Schedule
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full" role="table" aria-label="Token vesting schedule">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-600">
                    <th className="text-left py-4 text-sm font-semibold text-gray-900 dark:text-white" scope="col">
                      Category
                    </th>
                    <th className="text-left py-4 text-sm font-semibold text-gray-900 dark:text-white" scope="col">
                      Allocation
                    </th>
                    <th className="text-left py-4 text-sm font-semibold text-gray-900 dark:text-white" scope="col">
                      Cliff Period
                    </th>
                    <th className="text-left py-4 text-sm font-semibold text-gray-900 dark:text-white" scope="col">
                      Vesting Period
                    </th>
                    <th className="text-left py-4 text-sm font-semibold text-gray-900 dark:text-white" scope="col">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vestingData.map((item, index) => (
                    <tr key={item.category} className="border-b border-gray-100 dark:border-gray-600 last:border-b-0">
                      <td className="py-4 font-medium text-gray-900 dark:text-white">
                        {item.category}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {item.allocation}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {item.cliff}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {item.vesting}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {item.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Meme Footnote */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200 italic">
                * Uncle approves all vesting schedules. No early unlocks, no exceptions. 
                Even if you ask nicely. <span aria-hidden="true">🤝</span>
              </p>
            </div>
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Supply & Contract */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Supply & Contract
            </h2>
            
            <div className="space-y-6">
              <div>
                <div className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Total Supply
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">
                  1,000,000,000 BOBS
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Fixed supply, no minting function
                </p>
              </div>

              <div>
                <label htmlFor="contract-display" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Contract Address
                </label>
                <div className="flex items-center gap-2">
                  <div 
                    id="contract-display"
                    className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm text-gray-900 dark:text-white break-all"
                    role="textbox"
                    aria-readonly="true"
                  >
                    {BOBS.CONTRACT_ADDRESS}
                  </div>
                  <button
                    onClick={copyContractAddress}
                    className="px-4 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200 flex items-center gap-2 flex-shrink-0 focus-visible min-h-[44px]"
                    title="Copy contract address"
                    aria-label={copiedCA ? "Contract address copied" : "Copy contract address"}
                  >
                    {copiedCA ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                    <span className="hidden sm:inline">
                      {copiedCA ? 'Copied!' : 'Copy'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>Verified on Solscan</span>
              </div>
            </div>
          </div>

          {/* Documentation Panel */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Documentation
            </h2>
            
            <div className="space-y-4">
              <a
                href={LINKS.LITEPAPER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200 group focus-visible"
                style={{ minHeight: '44px' }}
                aria-label="Download BOBS Litepaper (opens in new tab)"
              >
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      Download Litepaper
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Comprehensive project overview
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" aria-hidden="true" />
              </a>

              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <div className="font-medium text-gray-900 dark:text-white">
                    Technical Overview
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Built on Solana with SPL token standard. Hybrid tokenomics combining 
                  meme culture with utility features.
                </p>
              </div>

              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                  Disclaimers
                </div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Culture, not counsel. DYOR. $BOBS is experimental. Past performance 
                  doesn't guarantee future results. Uncle is not a financial advisor.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Information */}
        <section className="mt-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Security & Transparency
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <Shield className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                    Liquidity Pool Lock
                  </h3>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    LP tokens locked for 12 months via trusted escrow service. 
                    Lock certificate available on request.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                    Contract Ownership
                  </h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Mint authority renounced. Freeze authority renounced. 
                    No admin functions remain active.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}