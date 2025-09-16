import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SearchInput } from './SearchInput';
import { SocialIcons } from './SocialIcons';
import { WalletButton } from './WalletButton';
import { useDarkMode } from '../hooks/useDarkMode';
import { Moon, Sun } from 'lucide-react';
import { scrollToElement } from '../utils/scroll';
import { getColorClasses } from '../styles/colors';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkMode, toggleDarkMode, mounted } = useDarkMode();
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About + FAQ', path: '/about' },
    { name: 'Tokenomics + Docs', path: '/tokenomics' },
    { name: 'Utility & Roadmap', path: '/utility' },
    { name: 'Community', path: '/community' },
    { name: 'AI Lab', path: '/ai' },
    { name: 'Buy $BOBS', path: '/#buy', isCTA: true },
  ];

  const isActiveRoute = (path: string) => {
    if (path.includes('#')) {
      return location.pathname === path.split('#')[0];
    }
    return location.pathname === path;
  };

  const handleNavClick = (path: string, e: React.MouseEvent) => {
    if (path.includes('#')) {
      e.preventDefault();
      const [route, anchor] = path.split('#');
      
      if (location.pathname !== route) {
        // Navigate to route first, then scroll after navigation
        window.history.pushState(null, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
        // Delay scroll to allow navigation to complete
        setTimeout(() => {
          scrollToElement(anchor);
        }, 100);
      } else {
        // Already on the right page, just scroll
        scrollToElement(anchor);
      }
      setIsMobileMenuOpen(false);
    }
  };

  if (!mounted) {
    return (
      <header className={`sticky top-0 z-50 shadow-sm ${getColorClasses.cardBg()} ${getColorClasses.cardBorder()}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className={`text-2xl font-bold ${getColorClasses.primaryText()}`}>
                $BOBS
              </Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`sticky top-0 z-50 shadow-sm transition-colors duration-200 ${getColorClasses.cardBg()} ${getColorClasses.cardBorder()}`}>
      {/* Top row with social icons */}
      <div className={`dark:bg-gray-800`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"  style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="flex justify-start items-center py-2">
                      <Link 
              to="/" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`text-4xl font-bold transition-colors duration-200 ${getColorClasses.primaryText()} hover:text-primary-700 dark:hover:text-primary-300`}
              style={{ fontSize: '48px', lineHeight: '1' }}
              aria-label="BOBS home"
            >
              $BOBS
            </Link>
          </div>
          <div className="flex justify-end items-center py-2">
            <SocialIcons size="desktop" />
          </div>
        </div>


      {/* Main header */}
        
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left section: Logo and Search */}
            <SearchInput 
              className="w-full max-w-sm"
            />


          {/* Center: Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-1 flex-1 justify-center px-8" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              item.path.includes('#') ? (
                <a
                  key={item.name}
                  href={item.path}
                  onClick={(e) => handleNavClick(item.path, e)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible ${
                    item.isCTA
                      ? getColorClasses.primaryButton()
                      : isActiveRoute(item.path)
                      ? `${getColorClasses.primaryBg(100)} ${getColorClasses.primaryText(700)}`
                      : `${getColorClasses.textSecondary()} ${getColorClasses.hover()} hover:text-gray-900 dark:hover:text-white`
                  }`}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible ${
                    item.isCTA
                      ? getColorClasses.primaryButton()
                      : isActiveRoute(item.path)
                      ? `${getColorClasses.primaryBg(0)} ${getColorClasses.primaryText(700)}`
                      : `${getColorClasses.textSecondary()} ${getColorClasses.hover()} hover:text-gray-900 dark:hover:text-white`
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
          </nav>

          {/* Right section: Wallet and Controls */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <WalletButton />
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-200 focus-visible ${getColorClasses.textMuted()} ${getColorClasses.hover()} hover:text-gray-900 dark:hover:text-white`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-200 focus-visible ${getColorClasses.textMuted()} ${getColorClasses.hover()} hover:text-gray-900 dark:hover:text-white`}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden border-t ${getColorClasses.cardBorder()}`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                item.path.includes('#') ? (
                  <a
                    key={item.name}
                    href={item.path}
                    onClick={(e) => {
                      handleNavClick(item.path, e);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 focus-visible ${
                      item.isCTA
                        ? getColorClasses.primaryButton()
                        : isActiveRoute(item.path)
                        ? `${getColorClasses.primaryBg(100)} ${getColorClasses.primaryText(700)}`
                        : `${getColorClasses.textSecondary()} ${getColorClasses.hover()} hover:text-gray-900 dark:hover:text-white`
                    }`}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 focus-visible ${
                      item.isCTA
                        ? getColorClasses.primaryButton()
                        : isActiveRoute(item.path)
                        ? `${getColorClasses.primaryBg(100)} ${getColorClasses.primaryText(700)}`
                        : `${getColorClasses.textSecondary()} ${getColorClasses.hover()} hover:text-gray-900 dark:hover:text-white`
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              ))}
            </div>
          </div>
        )}
      </div>
              </div>
    </header>
  );
}