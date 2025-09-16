import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { 
  Zap, 
  ShoppingBag, 
  CreditCard, 
  CheckCircle, 
  Clock, 
  Calendar,
  ArrowRight,
  Target,
  Users,
  TrendingUp
} from 'lucide-react';

interface UtilityCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

interface Milestone {
  title: string;
  description: string;
  status: 'done' | 'in-progress' | 'planned';
}

interface RoadmapPhase {
  phase: string;
  title: string;
  description: string;
  timeframe: string;
  milestones: Milestone[];
  color: string;
}

export function UtilityRoadmap() {
  const utilityCards: UtilityCard[] = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: 'Meme Token Culture',
      description: 'Building the strongest meme community in crypto with authentic internet culture.',
      features: [
        'Community-driven meme creation',
        'Cultural events and contests',
        'Uncle mascot merchandise',
        'Viral marketing campaigns'
      ]
    },
    {
      icon: <ShoppingBag className="w-8 h-8 text-green-500" />,
      title: 'Merch Accepting $BOBS',
      description: 'Real-world utility starts with merchandise you can actually buy with $BOBS.',
      features: [
        'Official Uncle merchandise store',
        'Limited edition collectibles',
        'Community-designed items',
        'Exclusive holder discounts'
      ]
    },
    {
      icon: <CreditCard className="w-8 h-8 text-blue-500" />,
      title: 'Pathway to Payments',
      description: 'Evolution from meme token to legitimate payment method and stablecoin utility.',
      features: [
        'Payment gateway integrations',
        'Merchant adoption program',
        'Stablecoin bridge development',
        'Real-world transaction utility'
      ]
    }
  ];

  const roadmapPhases: RoadmapPhase[] = [
    {
      phase: 'Phase 1',
      title: 'Meme Foundation',
      description: 'Establish $BOBS as the premier meme token with strong community culture.',
      timeframe: 'Q1 2024',
      color: 'yellow',
      milestones: [
        {
          title: 'Token Launch & Community Building',
          description: 'Deploy $BOBS token and establish core community channels',
          status: 'done'
        },
        {
          title: 'Uncle Mascot & Branding',
          description: 'Develop Uncle character and consistent brand identity',
          status: 'done'
        },
        {
          title: 'Social Media Presence',
          description: 'Build following across all major social platforms',
          status: 'in-progress'
        },
        {
          title: 'Meme Contest & Viral Campaigns',
          description: 'Launch community-driven meme creation initiatives',
          status: 'in-progress'
        },
        {
          title: 'Initial Exchange Listings',
          description: 'Get listed on major DEXs and centralized exchanges',
          status: 'planned'
        }
      ]
    },
    {
      phase: 'Phase 2',
      title: 'Utility Integration',
      description: 'Transform from pure meme to functional utility token with real-world use cases.',
      timeframe: 'Q2-Q3 2024',
      color: 'blue',
      milestones: [
        {
          title: 'Merchandise Store Launch',
          description: 'Official store accepting $BOBS for Uncle merchandise',
          status: 'planned'
        },
        {
          title: 'NFT Collection & Marketplace',
          description: 'Uncle NFT collection with $BOBS trading pairs',
          status: 'planned'
        },
        {
          title: 'Payment Gateway Development',
          description: 'Build infrastructure for merchant $BOBS payments',
          status: 'planned'
        },
        {
          title: 'Partnership Program',
          description: 'Onboard merchants and service providers',
          status: 'planned'
        }
      ]
    },
    {
      phase: 'Phase 3',
      title: 'Stablecoin Evolution',
      description: 'Evolve into hybrid meme-stablecoin with legitimate payment utility.',
      timeframe: 'Q4 2024 & Beyond',
      color: 'green',
      milestones: [
        {
          title: 'Stablecoin Bridge Protocol',
          description: 'Develop mechanism for stable value pegging',
          status: 'planned'
        },
        {
          title: 'Merchant Adoption Network',
          description: 'Scale payment acceptance across multiple industries',
          status: 'planned'
        },
        {
          title: 'DeFi Integration',
          description: 'Integrate with major DeFi protocols for lending/borrowing',
          status: 'planned'
        },
        {
          title: 'Global Payment Infrastructure',
          description: 'Establish $BOBS as legitimate payment method worldwide',
          status: 'planned'
        },
        {
          title: 'Regulatory Compliance',
          description: 'Achieve compliance for mainstream financial adoption',
          status: 'planned'
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'in-progress':
        return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
      case 'planned':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'done':
        return <CheckCircle className="w-4 h-4" />;
      case 'in-progress':
        return <Clock className="w-4 h-4" />;
      case 'planned':
        return <Calendar className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const getPhaseColor = (color: string) => {
    switch (color) {
      case 'yellow':
        return 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20';
      case 'blue':
        return 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20';
      case 'green':
        return 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20';
      default:
        return 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800';
    }
  };

  return (
        <Layout>
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Utility & Roadmap
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From meme culture to payment revolution. See how $BOBS evolves from 
            internet humor to legitimate financial utility.
          </p>
        </div>

        {/* Utility Cards */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              $BOBS Utility
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real utility built on authentic meme culture. From community engagement 
              to actual payments, $BOBS bridges humor and functionality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {utilityCards.map((card, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {card.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {card.description}
                </p>

                <ul className="space-y-3">
                  {card.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Roadmap Timeline */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Development Roadmap
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our three-phase evolution from meme token to legitimate payment infrastructure. 
              Track our progress and see what's coming next.
            </p>
          </div>

          <div className="space-y-12">
            {roadmapPhases.map((phase, phaseIndex) => (
              <div
                key={phaseIndex}
                className={`rounded-2xl border-2 p-8 ${getPhaseColor(phase.color)}`}
              >
                {/* Phase Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-sm font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600">
                        {phase.phase}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {phase.title}
                      </h3>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                      {phase.description}
                    </p>
                  </div>
                  <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-4 md:mt-0">
                    {phase.timeframe}
                  </div>
                </div>

                {/* Milestones */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {phase.milestones.map((milestone, milestoneIndex) => (
                    <div
                      key={milestoneIndex}
                      className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-600"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {milestone.title}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(milestone.status)}`}>
                          {getStatusIcon(milestone.status)}
                          {milestone.status === 'in-progress' ? 'In Progress' : 
                           milestone.status === 'done' ? 'Done' : 'Planned'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Vision Statement */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-2xl p-8 border border-primary-100 dark:border-primary-800 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                The Ultimate Vision
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Imagine a world where internet culture powers real financial transactions. 
                Where "plz send bobs" becomes a legitimate payment request. Where Uncle 
                approves your mortgage payment. This isn't just a meme—it's the future 
                of culturally-driven finance.
              </p>
              <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                "From memes to mortgages, $BOBS bridges culture and commerce."
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to Join the Revolution?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                Be part of the journey from meme culture to payment infrastructure. 
                Connect with our community and start your $BOBS journey today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/community"
                  className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  Join Community
                </Link>
                <a
                  href="/#buy"
                  className="px-8 py-4 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-xl font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <TrendingUp className="w-5 h-5" />
                  Buy $BOBS
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
              </Layout>
  );
}