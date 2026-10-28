import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface HeaderProps {
  navigate: (route: Route) => void;
  currentRoute: Route;
}

import LanguageToggle from './LanguageToggle';

const Header: React.FC<HeaderProps> = ({ navigate, currentRoute }) => {
  const { cartCount, wishlist, darkMode, toggleDarkMode, user, t } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { label: t('shop'), route: { page: 'shop' } as Route },
    { label: t('blog'), route: { page: 'blog' } as Route },
    { label: t('track'), route: { page: 'track' } as Route },
    { label: t('about'), route: { page: 'about' } as Route },
    { label: t('contact'), route: { page: 'contact' } as Route },
    { label: t('faq'), route: { page: 'faq' } as Route },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ page: 'shop', search: searchQuery.trim() });
      setSearchQuery('');
    }
  };

  // Close mobile menu when route changes
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const isActive = (page: string) => currentRoute.page === page;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b-2 border-[#E8C9A0] shadow-sm">
      {/* Announcement Bar */}
      <div className="bg-[#2C1810] text-white text-xs py-2">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <span className="font-handwritten text-base">🚚 Free delivery above ₹2,000 · COD available</span>
          <a href="tel:+919876543210" className="hidden sm:flex items-center gap-1.5 hover:text-[#E8C9A0] transition-colors">
            <span>📞</span>
            <span className="text-sm">+91 98765 43210</span>
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button onClick={() => navigate({ page: 'home' })} className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#8B6F47] rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="text-left hidden sm:block">
              <h1 className="text-base sm:text-lg font-bold text-[#2C1810] dark:text-white leading-tight font-serif">Arihant Enterprises</h1>
              <p className="text-[10px] sm:text-xs text-[#6B5437] dark:text-gray-400 font-handwritten text-sm leading-tight">Est. 2015 · Car Accessories</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive(item.route.page)
                    ? 'bg-[#8B6F47] text-white'
                    : 'text-[#2C1810] dark:text-gray-300 hover:bg-[#F5EDE0] dark:hover:bg-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search */}
            <form onSubmit={handleSearch} className="hidden lg:block relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 xl:w-56 pl-9 pr-4 py-2 bg-[#F5EDE0] dark:bg-gray-700 border border-[#E8C9A0] dark:border-gray-600 rounded-full text-sm text-[#2C1810] dark:text-gray-200 placeholder-[#6B5437] focus:outline-none focus:border-[#8B6F47] transition-all"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B5437]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </form>

            {/* Language Toggle */}
            <LanguageToggle />

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="w-9 h-9 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Account */}
            <button
              onClick={() => navigate({ page: user ? 'account' : 'account' })}
              className={`relative w-9 h-9 flex items-center justify-center rounded-full transition-colors ${
                isActive('account') ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              aria-label="Account"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => navigate({ page: 'wishlist' })}
              className={`relative w-9 h-9 flex items-center justify-center rounded-full transition-colors ${
                isActive('wishlist') ? 'bg-red-50 dark:bg-red-900/20 text-red-500' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              aria-label="Wishlist"
            >
              <svg className="w-5 h-5" fill={isActive('wishlist') ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => navigate({ page: 'cart' })}
              className={`relative flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                isActive('cart') ? 'bg-[#6B5437] text-white' : 'bg-[#8B6F47] hover:bg-[#6B5437] text-white'
              }`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-white text-[#8B6F47] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm border border-[#E8C9A0]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="lg:hidden pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47]"
            />
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </form>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
          <nav className="max-w-6xl mx-auto px-4 py-3 space-y-1">
            {navItems.map(item => (
              <button
                key={item.label}
                onClick={() => { navigate(item.route); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive(item.route.page)
                    ? 'bg-[#8B6F47] text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
