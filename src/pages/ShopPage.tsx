import React, { useState, useMemo } from 'react';
import { Product, ProductVariant, PageType } from '../types';
import { Search, Filter, Star, Eye, ShoppingBag, ArrowUpDown, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopPageProps {
  products: Product[];
  onNavigate: (page: PageType, productId?: string) => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  onNavigate,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const categories = ['All', 'Home & Living', 'Carry & Travel', 'Workspace & Tech', 'Wellness & Grooming'];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesQuery =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product, product.variants[0]);
    setAddedToast(product.title);
    setTimeout(() => setAddedToast(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Page Title & Intro */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">
          General Store Catalog
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#333333] font-normal">
          Curated Catalog & Essentials
        </h1>
        <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
          Inspect our entire collection of precision coffee tools, waxed canvas travel gear, solid walnut workstation objects, and Japanese botanical bath elixirs.
        </p>
      </div>

      {/* Control Bar: Categories, Search & Sorting */}
      <div className="bg-white p-6 rounded-2xl border border-[#E3D5CA] shadow-sm space-y-4">
        {/* Top Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E3D5CA] pb-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shrink-0 transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#333333] text-[#FAF6F2] shadow-sm'
                    : 'bg-[#FAF6F2] text-[#333333]/80 hover:bg-[#E3D5CA]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 text-xs text-[#333333] shrink-0">
            <ArrowUpDown className="w-4 h-4 text-[#8C7A5B]" />
            <span className="font-bold">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#FAF6F2] border border-[#E3D5CA] rounded-lg px-3 py-1.5 text-xs text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
            >
              <option value="featured">Featured Collection</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Bottom Search Bar & Item Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8C7A5B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter items by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-full pl-9 pr-4 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
            />
          </div>

          <span className="text-xs text-[#333333]/60 font-mono">
            Showing <strong className="text-[#333333]">{filteredProducts.length}</strong> curated items
          </span>
        </div>
      </div>

      {/* Added Toast */}
      <AnimatePresence>
        {addedToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-24 right-6 z-50 bg-[#8C7A5B] text-white px-5 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-2xl"
          >
            <Check className="w-4 h-4" /> Added "{addedToast}" to your bag!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white p-16 rounded-2xl border border-[#E3D5CA] text-center space-y-4">
          <Filter className="w-8 h-8 text-[#8C7A5B] mx-auto" />
          <h3 className="font-serif text-xl text-[#333333]">No items match your selected filters</h3>
          <p className="text-xs text-[#333333]/70">
            Try clearing search keywords or selecting another category above.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="bg-[#333333] text-white px-6 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl overflow-hidden border border-[#E3D5CA] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => onNavigate('product', product.id)}
            >
              <div className="relative h-64 overflow-hidden bg-[#FAF6F2]">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Rating Badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-medium text-[#333333] flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-[#8C7A5B] fill-[#8C7A5B]" />
                  <span>{product.rating}</span>
                </div>

                {/* Quick View Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setQuickViewProduct(product);
                  }}
                  className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-[#333333] hover:text-[#8C7A5B] shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Quick Inspect"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8C7A5B] font-bold">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-base font-medium text-[#333333] group-hover:text-[#8C7A5B] transition-colors mt-0.5 line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-xs text-[#333333]/70 font-light line-clamp-2 mt-1">
                    {product.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E3D5CA]/60 flex items-center justify-between">
                  <div>
                    <span className="font-serif font-semibold text-lg text-[#333333]">
                      ${product.price}
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-[#333333]/40 line-through ml-2">
                        ${product.compareAtPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => handleQuickAdd(e, product)}
                    className="bg-[#333333] hover:bg-[#8C7A5B] text-white px-3.5 py-2 rounded-full text-[11px] font-medium uppercase tracking-wider transition-colors shadow-sm"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#333333]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FAF6F2] w-full max-w-3xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#E3D5CA] grid grid-cols-1 sm:grid-cols-2 gap-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-[#333333]/60 hover:text-[#333333] hover:bg-[#E3D5CA]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="rounded-xl overflow-hidden border border-[#E3D5CA] bg-white h-72 sm:h-full">
                <img
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-bold">
                    {quickViewProduct.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#333333] font-medium">
                    {quickViewProduct.title}
                  </h3>
                  <p className="text-xs text-[#333333]/70 font-light">{quickViewProduct.subtitle}</p>
                  <p className="font-serif font-bold text-2xl text-[#333333] pt-2">
                    ${quickViewProduct.price}
                  </p>
                  <p className="text-xs text-[#333333]/80 leading-relaxed font-light line-clamp-3">
                    {quickViewProduct.description}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#E3D5CA]">
                  <button
                    onClick={() => {
                      onAddToCart(quickViewProduct, quickViewProduct.variants[0]);
                      setQuickViewProduct(null);
                    }}
                    className="w-full bg-[#333333] hover:bg-[#8C7A5B] text-white py-3 rounded-full text-xs font-medium uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#E3D5CA]" />
                    <span>Quick Add To Bag (${quickViewProduct.price})</span>
                  </button>

                  <button
                    onClick={() => {
                      const pid = quickViewProduct.id;
                      setQuickViewProduct(null);
                      onNavigate('product', pid);
                    }}
                    className="w-full bg-transparent hover:bg-[#E3D5CA]/50 text-[#333333] py-2.5 rounded-full text-xs font-medium uppercase tracking-widest border border-[#E3D5CA]"
                  >
                    View Full Product Details →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
