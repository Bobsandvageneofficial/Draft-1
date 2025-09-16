import React, { useState } from 'react';
import { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ChevronDown, ChevronUp, Coffee, Zap, Target, CreditCard } from 'lucide-react';
import { handleInitialHash } from '../utils/scroll';

interface FAQItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

export function AboutFAQ() {
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  useEffect(() => {
    // Handle initial hash on page load for FAQ deep links
    handleInitialHash();
    
    // Check if URL has a hash that matches an FAQ item
    const hash = window.location.hash.substring(1);
    if (hash && faqItems.some(item => item.id === hash)) {
      setOpenFAQ(hash);
    }
  }, []);

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
    // Update URL hash when FAQ is opened
    if (openFAQ !== id) {
      window.history.pushState(null, '', `#${id}`);
    } else {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const faqItems: FAQItem[] = [
    {
      id: 'what-is-bobs',
      question: 'What is $BOBS?',
      answer: (
        <div className="space-y-3">
          <p>
            $BOBS is a hybrid meme token and utility stablecoin born from internet culture. 
            It combines the humor and community of meme tokens with real-world utility as a payment method.
          </p>
          <p>
            Starting as a cultural phenomenon, $BOBS aims to evolve into a legitimate payment 
            solution where you can actually use it for everyday transactions.
          </p>
        </div>
      )
    },
    {
      id: 'financial-advice',
      question: 'Is this financial advice?',
      answer: (
        <div className="flex items-start gap-3">
          <Coffee className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white mb-2">
              Nope. Sip chai tea, do your own research.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              $BOBS is culture-first, not financial advice. We're here for the memes and the vision, 
              but always DYOR (Do Your Own Research) before making any investment decisions.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'how-to-buy',
      question: 'How do I buy?',
      answer: (
        <div className="space-y-4">
          <p>Getting $BOBS is easy! Follow these steps:</p>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li>Connect your Solana wallet (Phantom, Solflare, or Backpack)</li>
            <li>Make sure you have some SOL for the transaction</li>
            <li>Use our safe buy module with the verified contract address</li>
            <li>Set your slippage tolerance (we recommend 1-2%)</li>
            <li>Confirm the swap and welcome to the $BOBS family!</li>
          </ol>
          <div className="mt-4">
            <a
              href="/#buy"
              className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors duration-200"
            >
              Go to Safe Buy Module
            </a>
          </div>
        </div>
      )
    },
    {
      id: 'pay-with-bobs',
      question: 'Can I pay in $BOBS?',
      answer: (
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white mb-2">
              Soon. Imagine the chaos.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              We're working on partnerships and integrations to make $BOBS a legitimate payment method. 
              Picture paying for your morning coffee, rent, or online purchases with $BOBS. 
              The future is beautifully chaotic.
            </p>
          </div>
        </div>
      )
    }
  ];

  return (
    <Layout
      title="About $BOBS + FAQ | Meme Origin & Vision"
      description="Learn about $BOBS meme origin, unique culture-utility hybrid approach, and vision for payment revolution. Get answers to frequently asked questions."
      canonicalUrl="https://bobsandvagene.com/about"
      keywords="BOBS about, meme origin, Uncle mascot, FAQ, culture utility hybrid, payment revolution"
    >
      <div className="max-w-4xl mx-auto container-padding section-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-display text-gray-900 dark:text-white mb-6 fade-in">
            About $BOBS + FAQ
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto slide-up">
            From internet meme to payment revolution. Learn about the culture, 
            vision, and chaos behind $BOBS.
          </p>
        </div>

        {/* Meme Origin Section */}
        <section className="mb-16">
          <div className="card p-8">
            <h2 className="text-headline text-gray-900 dark:text-white mb-6">
              The Meme Origin
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                Born from the depths of internet culture, "plz send bobs and vagene" became 
                an iconic meme representing the chaotic, unfiltered nature of online communication. 
                What started as a humorous phrase evolved into something much bigger.
              </p>
              <p>
                $BOBS takes this cultural phenomenon and transforms it into a legitimate 
                cryptocurrency project. We're not just riding the meme wave – we're building 
                on top of it to create something genuinely useful.
              </p>
              <p>
                The Uncle mascot represents the everyman's approach to crypto: friendly, 
                approachable, and slightly chaotic. He's pointing the way to a future where 
                memes and utility coexist.
              </p>
            </div>
          </div>
        </section>

        {/* Why $BOBS is Unique */}
        <section className="mb-16">
          <div className="card p-8">
            <h2 className="text-headline text-gray-900 dark:text-white mb-8">
              Why $BOBS is Unique
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center" aria-hidden="true">
                    <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-title text-gray-900 dark:text-white">
                    Humor First
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  We embrace the absurdity and humor of internet culture. $BOBS doesn't 
                  take itself too seriously, but we take our community and vision very seriously.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center" aria-hidden="true">
                    <Target className="w-5 h-5 text-green-600 dark:text-green-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-title text-gray-900 dark:text-white">
                    Real Utility
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Beyond the memes, $BOBS is designed to become a practical payment solution. 
                  We're building partnerships and infrastructure for real-world usage.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="mb-16">
          <div className="bg-gradient-primary rounded-2xl p-8 border-gradient">
            <h2 className="text-headline text-gray-900 dark:text-white mb-6">
              Our Vision: From Meme to Stable Payments
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                The ultimate goal of $BOBS is to bridge the gap between meme culture and 
                practical cryptocurrency usage. We envision a future where $BOBS functions 
                as both a cultural symbol and a stable payment method.
              </p>
              <p>
                Through careful tokenomics and strategic partnerships, $BOBS will evolve 
                from a volatile meme token into a stable payment solution. Imagine a world 
                where the chaos of internet culture powers legitimate financial transactions.
              </p>
              <p>
                This isn't just about creating another token – it's about proving that 
                community-driven projects born from memes can have real-world impact and utility.
              </p>
            </div>
          </div>
        </section>

        {/* Callout Card */}
        <section className="mb-16">
          <div className="card p-8 border-l-4 border-primary-500 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center" aria-hidden="true">
                <CreditCard className="w-8 h-8 text-primary-600 dark:text-primary-400" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-headline text-gray-900 dark:text-white mb-4">
              "Imagine paying rent in $BOBS."
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              The future where memes meet mortgages. Where culture becomes currency. 
              Where Uncle approves your payment.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section>
          <div className="card p-8">
            <h2 className="text-headline text-gray-900 dark:text-white mb-8">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              {faqItems.map((item) => (
                <div
                  key={item.id}
                  id={item.id}
                  className="border border-gray-200 dark:border-gray-600 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(item.id)}
                    className="w-full px-6 py-4 text-left bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200 flex items-center justify-between focus-visible"
                    aria-expanded={openFAQ === item.id}
                    aria-controls={`faq-content-${item.id}`}
                  >
                    <span className="text-title text-gray-900 dark:text-white">
                      {item.question}
                    </span>
                    {openFAQ === item.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  
                  {openFAQ === item.id && (
                    <div
                      id={`faq-content-${item.id}`}
                      className="px-6 py-4 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                      role="region"
                      aria-labelledby={item.id}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}