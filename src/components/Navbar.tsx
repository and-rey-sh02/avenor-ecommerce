import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCartStore } from '../store/useCartStore';

interface NavbarProps {
  currentView: string;
  currentFilter?: string;
  onNavigate: (view: string, params?: Record<string, any>) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  currentFilter,
  onNavigate,
  onOpenSearch,
  onOpenWishlist,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollbarPadding, setScrollbarPadding] = useState(0);
  const totalCartCount = useCartStore((state) => state.getTotalCount());
  const wishlistCount = useCartStore((state) => state.wishlist.length);

  // Lock background scroll without horizontal layout shift while mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.paddingRight = '';
      setScrollbarPadding(0);
      return;
    }

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      setScrollbarPadding(scrollbarWidth);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.paddingRight = '';
      setScrollbarPadding(0);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Catalog', view: 'catalog' },
    { label: 'New Arrivals', view: 'catalog', params: { filter: 'new' } },
    { label: 'Sale', view: 'catalog', params: { filter: 'sale' } },
    { label: 'About Us', view: 'about' },
    { label: 'Contact', view: 'contacts' },
  ];

  const handleNavClick = (view: string, params?: Record<string, any>) => {
    onNavigate(view, params);
    setMobileMenuOpen(false);
  };

  const handleSearchClick = () => {
    setMobileMenuOpen(false);
    onOpenSearch();
  };

  const handleWishlistClick = () => {
    setMobileMenuOpen(false);
    onOpenWishlist();
  };

  return (
    <>
      <header
        style={scrollbarPadding > 0 ? { paddingRight: `${scrollbarPadding}px` } : undefined}
        className={`fixed top-0 left-0 right-0 z-[60] border-b border-[#2A2A2D] transition-colors duration-200 ${
          mobileMenuOpen ? 'bg-[#0F0F10]' : 'glass-nav'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 h-16 md:h-[72px] flex items-center justify-between gap-2 min-w-0">
          {/* Left: Brand Logo & Desktop Navigation */}
          <div className="flex items-center gap-4 md:gap-6 lg:gap-8 xl:gap-10 min-w-0">
            <button
              onClick={() => handleNavClick('home')}
              className="shrink-0 font-bold text-lg sm:text-xl md:text-2xl tracking-tight sm:tracking-tighter text-white hover:text-gray-300 transition-colors uppercase text-left leading-none"
            >
              AVENOR
            </button>

            {/* Desktop & Tablet Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-8 min-w-0"
            >
              {navLinks.map((link) => {
                const linkFilter = link.params?.filter;
                const isActive =
                  currentView === link.view &&
                  ((!linkFilter && (!currentFilter || currentFilter === 'all')) ||
                    (linkFilter && linkFilter === currentFilter));

                return (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.view, link.params)}
                    className={`text-[11px] lg:text-xs uppercase tracking-[0.08em] lg:tracking-[0.16em] font-semibold transition-colors duration-200 py-1 whitespace-nowrap shrink-0 border-b-2 ${
                      isActive
                        ? 'text-white border-white'
                        : 'text-[#A5A5A5] border-transparent hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Action Icons (consistent sizing & fixed positions) */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 md:gap-2 lg:gap-3 shrink-0">
            {/* Search Button */}
            <button
              type="button"
              onClick={handleSearchClick}
              aria-label="Search"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#A5A5A5] hover:text-white transition-colors shrink-0"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={handleWishlistClick}
              aria-label="Wishlist"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#A5A5A5] hover:text-white transition-colors relative shrink-0"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 sm:right-1 bg-[#D4AF37] text-black text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center leading-none">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={() => handleNavClick('cart')}
              aria-label="Shopping Bag"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#A5A5A5] hover:text-white transition-colors relative shrink-0"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-1 right-0.5 sm:right-1 bg-white text-black text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center leading-none">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu / Close Toggle (same exact button slot & position) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              className="md:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-white hover:text-gray-300 transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay positioned beneath the persistent header */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden fixed inset-0 z-[55] bg-[#0F0F10] pt-16 flex flex-col overflow-y-auto overscroll-contain"
          >
            <div className="flex-1 flex flex-col justify-between px-4 sm:px-6 py-6 min-h-0">
              {/* Main Navigation Links */}
              <nav aria-label="Mobile menu links" className="flex flex-col my-auto">
                {navLinks.map((link) => {
                  const linkFilter = link.params?.filter;
                  const isActive =
                    currentView === link.view &&
                    ((!linkFilter && (!currentFilter || currentFilter === 'all')) ||
                      (linkFilter && linkFilter === currentFilter));

                  return (
                    <button
                      key={link.label}
                      onClick={() => handleNavClick(link.view, link.params)}
                      className={`w-full text-left text-base sm:text-lg uppercase tracking-[0.22em] font-bold py-4 border-b border-[#2A2A2D] transition-colors flex items-center justify-between gap-3 ${
                        isActive ? 'text-white border-white' : 'text-[#A5A5A5] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Bottom Footer Info Bar */}
              <div className="pt-6 mt-6 border-t border-[#2A2A2D] flex flex-wrap justify-between items-center gap-2 text-xs text-[#A5A5A5]">
                <span className="tracking-wide">Free Express Worldwide Shipping</span>
                <span className="text-[#D4AF37] font-semibold tracking-wider">
                  Concierge Active
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
