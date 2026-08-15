import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import {
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Search,
  MessageCircle,
  Sparkles,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const {
    theme,
    toggleTheme,
    cartItems,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    storeSettings
  } = useContext(ShopContext);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setMobileOpen(false);
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      
      {/* Top Notice Bar */}
      <div
        className="py-1.5 px-4 text-center text-[11px] font-semibold flex items-center justify-center gap-2 border-b transition-colors"
        style={{
          backgroundColor: 'var(--bg-muted)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-secondary)'
        }}
      >
        <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-brand)' }} />
        <span>Order Directly on WhatsApp for Instant Confirmation & Express Delivery!</span>
        <a
          href={`https://wa.me/${storeSettings.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 font-bold underline ml-2 hover:opacity-80"
          style={{ color: 'var(--accent-brand)' }}
        >
          <MessageCircle className="w-3 h-3" /> Chat Now
        </a>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          scrolled ? 'glass shadow-sm' : ''
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--overlay-bg)' : 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            
            {/* Logo */}
            <div
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1 cursor-pointer group select-none"
            >
              <span
                className="text-xl lg:text-2xl font-black tracking-[0.15em] uppercase"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              >
                VOGUE
              </span>
              <span
                className="text-xl lg:text-2xl font-light tracking-[0.15em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                &amp;CO
              </span>
            </div>

            {/* Search Bar - Desktop & Tablet */}
            <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
              <input
                type="text"
                placeholder="Search trench coats, handbags, watches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full py-2 pl-10 pr-8 text-xs transition-all focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              />
              <Search className="w-4 h-4 absolute left-3.5 top-2.5" style={{ color: 'var(--text-muted)' }} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2 text-xs opacity-60 hover:opacity-100"
                  style={{ color: 'var(--text-muted)' }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-wider">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="transition-colors hover:opacity-100"
                  style={{
                    color: selectedCategory === cat.id ? 'var(--accent-brand)' : 'var(--text-secondary)'
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Right Header Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              
              {/* Direct WhatsApp Contact Button */}
              <a
                href={`https://wa.me/${storeSettings.whatsappNumber}?text=Hi%20Vogue%20%26%20Co.,%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/20" />
                <span>WhatsApp Us</span>
              </a>

              {/* Theme Switcher Button */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full transition-colors"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-default)'
                }}
                title="Toggle Light/Dark Theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2.5 rounded-full transition-colors"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-default)'
                }}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Bag Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-3.5 py-2 rounded-full font-bold text-xs transition-all shadow-sm"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Bag</span>
                {cartCount > 0 && (
                  <span
                    className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold"
                    style={{
                      backgroundColor: 'var(--accent-brand)',
                      color: '#ffffff'
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Toggle Button */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2.5 rounded-xl transition-colors"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-default)'
                }}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>

          </div>

          {/* Mobile Search input bar */}
          <div className="md:hidden pb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full py-2 pl-9 pr-4 text-xs focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              />
              <Search className="w-4 h-4 absolute left-3 top-2.5" style={{ color: 'var(--text-muted)' }} />
            </div>
          </div>

        </div>

        {/* Mobile Dropdown Drawer Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <div className="p-4 space-y-4">
                
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-2">
                    Browse Categories
                  </p>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                      style={{
                        backgroundColor: selectedCategory === cat.id ? 'var(--bg-muted)' : 'transparent',
                        color: selectedCategory === cat.id ? 'var(--accent-brand)' : 'var(--text-primary)'
                      }}
                    >
                      <span>{cat.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
                  <a
                    href={`https://wa.me/${storeSettings.whatsappNumber}?text=Hi!%20I%20have%20a%20question.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-bold text-emerald-500"
                  >
                    <MessageCircle className="w-4 h-4" /> Order via WhatsApp
                  </a>

                  <button
                    onClick={toggleTheme}
                    className="text-xs font-semibold flex items-center gap-1.5"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
                    <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </nav>
    </header>
  );
};
