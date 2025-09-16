import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ExternalLink, Search } from 'lucide-react';
import { searchContent, getCategoryConfig, type SearchResult, type SearchResponse } from '../lib/search';

interface SearchDropdownProps {
  query: string;
  isOpen: boolean;
  onClose: () => void;
  onResultClick: () => void;
}

export function SearchDropdown({ query, isOpen, onClose, onResultClick }: SearchDropdownProps) {
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Flatten results for keyboard navigation
  const flatResults = results?.results || [];

  useEffect(() => {
    if (!isOpen || !query.trim()) {
      setResults(null);
      setSelectedIndex(-1);
      return;
    }

    const performSearch = async () => {
      setLoading(true);
      try {
        const searchResults = await searchContent(query);
        setResults(searchResults);
        setSelectedIndex(-1);
      } catch (error) {
        console.error('Search failed:', error);
        setResults(null);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query, isOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || !flatResults.length) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < flatResults.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : flatResults.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && selectedIndex < flatResults.length) {
            handleResultClick(flatResults[selectedIndex]);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, flatResults, selectedIndex, onClose]);

  // Scroll selected item into view
  useEffect(() => {
    if (selectedIndex >= 0 && dropdownRef.current) {
      const selectedElement = dropdownRef.current.querySelector(
        `[data-index="${selectedIndex}"]`
      ) as HTMLElement;
      
      if (selectedElement) {
        selectedElement.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }
    }
  }, [selectedIndex]);

  const handleResultClick = (result: SearchResult) => {
    onResultClick();
    
    if (result.url.includes('#')) {
      const [path, anchor] = result.url.split('#');
      if (window.location.pathname !== path) {
        navigate(result.url);
      } else {
        const element = document.getElementById(anchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      navigate(result.url);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-xl z-50 max-h-96 overflow-hidden">
      <div ref={dropdownRef} className="max-h-96 overflow-y-auto">
        {loading ? (
          <div className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400">
              <div className="w-4 h-4 border-2 border-gray-300 border-t-primary-600 rounded-full animate-spin" />
              <span className="text-sm">Searching...</span>
            </div>
          </div>
        ) : !query.trim() ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Start typing to search pages, docs, NFTs, and memes</p>
          </div>
        ) : results && results.totalCount === 0 ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No results found for "{query}"</p>
            <p className="text-xs mt-1">Try searching for "BOBS", "Uncle", "NFT", or "meme"</p>
          </div>
        ) : results ? (
          <div>
            {/* Results by category */}
            {Object.entries(results.categories).map(([categoryKey, categoryResults]) => {
              if (categoryResults.length === 0) return null;
              
              const config = getCategoryConfig(categoryKey);
              
              return (
                <div key={categoryKey} className="border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                  <div className="px-4 py-2 bg-gray-50 dark:bg-gray-700">
                    <h3 className={`text-sm font-medium flex items-center gap-2 ${config.color}`}>
                      <span>{config.icon}</span>
                      {config.name} ({categoryResults.length})
                    </h3>
                  </div>
                  
                  <div>
                    {categoryResults.map((result, index) => {
                      const globalIndex = flatResults.findIndex(r => r.id === result.id);
                      const isSelected = globalIndex === selectedIndex;
                      
                      return (
                        <button
                          key={result.id}
                          data-index={globalIndex}
                          onClick={() => handleResultClick(result)}
                          className={`w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 flex items-start gap-3 ${
                            isSelected ? 'bg-primary-50 dark:bg-primary-900/20' : ''
                          }`}
                        >
                          {result.thumbnail && (
                            <img
                              src={result.thumbnail}
                              alt=""
                              className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                            />
                          )}
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                                {result.title}
                              </h4>
                              {result.url.startsWith('http') && (
                                <ExternalLink className="w-3 h-3 text-gray-400 flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                              {result.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            
            {/* Footer */}
            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-700 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {results.totalCount} result{results.totalCount !== 1 ? 's' : ''} • 
                Use ↑↓ to navigate, Enter to select, Esc to close
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}