import React, { useState } from 'react';
import { PageType, Product } from '../types';
import { ShoppingBag, Search, Menu, X, ArrowRight, ShieldCheck, Truck, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType, productId?: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  products: Product[];
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
  products,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const navItems: { label: string; page: PageType }[] = [
    { label: 'Storefront', page: 'home' },
    { label: 'Silk Motion ✦', page: 'silk-motion' },
    { label: 'Products', page: 'shop' },
    { label: 'About Us', page: 'about' },
    { label: 'Track Order', page: 'track' },
    { label: 'FAQ', page: 'faq' },
    { label: 'Contact Us', page: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F2]/90 backdrop-blur-md border-b border-[#E3D5CA]/60 transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#333333] text-[#FAF6F2] py-2 px-4 text-xs tracking-wider text-center font-medium flex items-center justify-center gap-6 overflow-hidden">
        <span className="inline-flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5 text-[#8C7A5B]" />
          Complimentary Worldwide Express Shipping on Orders Over $150
        </span>
        <span className="hidden md:inline-block text-[#8C7A5B]">•</span>
        <span className="hidden md:inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#8C7A5B]" />
          30-Day Risk-Free Trial & Heirloom Guarantee
        </span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Mobile Menu Button & Search Trigger */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#333333] hover:text-[#8C7A5B] focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <button
            id="header-search-toggle-btn"
            onClick={() => setIsSearchOpen(true)}
            className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-widest text-[#333333]/80 hover:text-[#333333] bg-[#E3D5CA]/30 hover:bg-[#E3D5CA]/60 px-3.5 py-2 rounded-full border border-[#E3D5CA] transition-all"
          >
            <Search className="w-3.5 h-3.5 text-[#8C7A5B]" />
            <span>Search Catalog...</span>
          </button>
        </div>

        {/* Center: Brand Identity Logo */}
        <div className="text-center cursor-pointer" onClick={() => onNavigate('home')}>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.22em] text-[#333333] font-normal uppercase">
            Aurelia
          </h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C7A5B] font-medium -mt-1 hidden sm:block">
            Curated General Store
          </p>
        </div>

        {/* Right: Actions (Search Mobile + Cart) */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            id="mobile-search-btn"
            onClick={() => setIsSearchOpen(true)}
            className="sm:hidden p-2 text-[#333333] hover:text-[#8C7A5B] transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            id="header-cart-btn"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-[#333333] text-[#FAF6F2] hover:bg-[#8C7A5B] px-4 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium transition-all duration-300 shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 text-[#E3D5CA]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="bg-[#8C7A5B] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Navigation Links Bar */}
      <nav className="hidden lg:block border-t border-[#E3D5CA]/40 bg-[#FAF6F2]/80 py-3">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-10 text-xs font-medium uppercase tracking-[0.2em] text-[#333333]">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                id={`nav-link-${item.page}`}
                onClick={() => onNavigate(item.page)}
                className={`relative py-1 transition-colors hover:text-[#8C7A5B] ${
                  isActive ? 'text-[#8C7A5B] font-semibold' : 'text-[#333333]/80'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8C7A5B]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FAF6F2] border-t border-[#E3D5CA] px-6 py-6 overflow-hidden"
          >
            <div className="flex flex-col gap-4 text-sm font-medium uppercase tracking-widest">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    onNavigate(item.page);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between text-left py-2 border-b border-[#E3D5CA]/40 transition-colors ${
                    currentPage === item.page ? 'text-[#8C7A5B] font-semibold' : 'text-[#333333]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#8C7A5B]" />
                </button>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-[#E3D5CA] text-xs text-[#333333]/70 space-y-2">
              <p>📍 Kyoto • Stockholm • Oregon</p>
              <p>✉️ support@aurelia-store.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#333333]/60 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              className="bg-[#FAF6F2] w-full max-w-2xl rounded-2xl p-6 shadow-2xl border border-[#E3D5CA]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E3D5CA]">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-5 h-5 text-[#8C7A5B]" />
                  <input
                    type="text"
                    placeholder="Search curated items, materials, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full bg-transparent text-[#333333] placeholder-[#333333]/50 text-base focus:outline-none font-sans"
                  />
                </div>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1 rounded-full text-[#333333]/60 hover:text-[#333333] hover:bg-[#E3D5CA]/40"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Results */}
              <div className="mt-4 max-h-96 overflow-y-auto no-scrollbar space-y-3">
                {searchQuery.trim() === '' ? (
                  <div className="py-8 text-center text-xs uppercase tracking-widest text-[#333333]/60">
                    Type to search our curated collection (e.g. Kettle, Leather, Walnut, Hinoki)
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="py-8 text-center text-sm text-[#333333]/70">
                    No curated items found matching "{searchQuery}"
                  </div>
                ) : (
                  filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onNavigate('product', product.id);
                        setIsSearchOpen(false);
                      }}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-[#E3D5CA]/40 cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-14 h-14 object-cover rounded-lg border border-[#E3D5CA]"
                        />
                        <div>
                          <p className="font-serif font-medium text-[#333333] group-hover:text-[#8C7A5B] transition-colors">
                            {product.title}
                          </p>
                          <p className="text-xs text-[#8C7A5B] font-medium">{product.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-serif font-semibold text-[#333333]">${product.price}</span>
                        <ArrowRight className="w-4 h-4 text-[#8C7A5B] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
