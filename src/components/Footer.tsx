import React from 'react';
import { SocialIcons } from './SocialIcons';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-colors duration-200" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-4">
          {/* Social Icons */}
          <SocialIcons size="desktop" />
          
          {/* Legal Text */}
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center max-w-2xl leading-relaxed">
            $BOBS is culture-first. Not financial advice. DYOR. No admin will DM you first.
          </p>
        </div>
      </div>
    </footer>
  );
}