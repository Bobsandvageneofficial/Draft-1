import React from 'react';
import { AlertTriangle, Shield } from 'lucide-react';

export function LegalBar() {
  return (
    <div className="bg-yellow-50 dark:bg-yellow-900/20 border-t border-yellow-200 dark:border-yellow-800 py-4" role="banner" aria-label="Legal disclaimer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" aria-hidden="true" />
            <Shield className="w-5 h-5 text-yellow-600 dark:text-yellow-400" aria-hidden="true" />
          </div>
          <p className="text-sm text-yellow-800 dark:text-yellow-200 leading-relaxed">
            <strong>$BOBS is a meme-first community token with utility plans.</strong> Not financial advice. DYOR. 
            Verify the contract. No admin will DM you first.
          </p>
        </div>
      </div>
    </div>
  );
}