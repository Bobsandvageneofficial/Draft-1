import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Header } from './Header';
import { LegalBar } from './LegalBar';
import { Footer } from './Footer';
import { getColorClasses } from '../styles/colors';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  ogImage?: string;
  canonicalUrl?: string;
  keywords?: string;
  noIndex?: boolean;
}

export function Layout({ 
  children, 
  title = "$BOBS - Hybrid Meme Token + Utility Stablecoin",
  description = "From meme culture to payment revolution. $BOBS bridges humor and functionality with real-world utility.",
  ogImage = "https://bobsandvagene.com/og-image.jpg",
  canonicalUrl,
  keywords = "BOBS, meme token, Solana, cryptocurrency, Uncle, payments, stablecoin, DeFi",
  noIndex = false
}: LayoutProps) {
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        {noIndex && <meta name="robots" content="noindex, nofollow" />}
        
        {/* Open Graph */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BOBS Token" />
        
        {/* Twitter */}
        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={description} />
        <meta property="twitter:image" content={ogImage} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:creator" content="@bobsandvagene" />
        
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      </Helmet>
      
      <div className={`${getColorClasses.surfaceGradient()} transition-colors duration-200`} role="document">
        <Header />
        <main id="main-content" className="pt-8" role="main" aria-label="Main content">
          {children}
        </main>
        <LegalBar />
        <Footer />
      </div>
    </>
  );
}