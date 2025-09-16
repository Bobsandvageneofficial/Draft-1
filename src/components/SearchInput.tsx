import React, { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { SearchDropdown } from './SearchDropdown';
import { getColorClasses } from '../styles/colors';

interface SearchInputProps {
  className?: string;
}

export function SearchInput({ className = '' }: SearchInputProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.trim().length > 0 || isFocused);
  };

  const handleFocus = () => {
    setIsFocused(true);
    setIsOpen(query.trim().length > 0 || true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Delay closing to allow clicking on results
    setTimeout(() => {
      if (!document.activeElement?.closest('[data-search-dropdown]')) {
        setIsOpen(false);
      }
    }, 150);
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
  };

  const handleResultClick = () => {
    setIsOpen(false);
    setIsFocused(false);
  };

  return (
    <div className={`relative ${className}`} data-search-dropdown>
      <label htmlFor="search-bobs" className="sr-only">
        Search BOBS
      </label>
      <div className="relative">
        <Search 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4 pointer-events-none" 
          aria-hidden="true"
        />
        <input
          id="search-bobs"
          type="search"
          value={query}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="Search $BOBS?"
          className={`w-full pl-10 pr-10 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
            isOpen ? 'rounded-b-none border-b-0' : ''
          } max-w-[420px] min-h-[44px] ${getColorClasses.cardBg()} ${getColorClasses.cardBorder()} ${getColorClasses.textPrimary()} ${getColorClasses.focus()}`}
          aria-label="Search BOBS content"
          autoComplete="off"
        />
        
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className={`absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200 ${getColorClasses.textMuted()} hover:text-gray-600 dark:hover:text-gray-300`}
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      
      <SearchDropdown
        query={query}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onResultClick={handleResultClick}
      />
    </div>
  );
}