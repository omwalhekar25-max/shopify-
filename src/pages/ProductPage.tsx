import React, { useState, useEffect } from 'react';
import { Product, ProductVariant, PageType } from '../types';
import { Star, Truck, RotateCcw, ShieldCheck, Check, ShoppingBag, ArrowLeft, Share2, Heart, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductPageProps {
  product: Product;
  allProducts: Product[];
  onNavigate: (page: PageType, productId?: string) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  allProducts,
  onNavigate,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || { id: 'default', name: 'Standard Edition', inStock: true }
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [addedToast, setAddedToast] = useState<boolean>(false);
  const [showStickyBottomBar, setShowStickyBottomBar] = useState<boolean>(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('specs');

  // Sync selected variant when product changes
  useEffect(() => {
    if (product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
    }
    setActiveImageIndex(0);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [product]);

  // Scroll listener to show sticky bottom buy bar
  useEffect(() => {
    const handleScroll = () => {
      const buySection = document.getElementById('main-pdp-buy-section');
      if (buySection) {
        const rect = buySection.getBoundingClientRect();
        setShowStickyBottomBar(rect.bottom < 0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Breadcrumbs Navigation */}
      <div className="flex items-center justify-between text-xs text-[#333333]/70 font-medium border-b border-[#E3D5CA]/50 pb-4">
        <button
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1.5 hover:text-[#8C7A5B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </button>
        <div className="hidden sm:flex items-center gap-2 text-[#8C7A5B]">
          <span>Storefront</span>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-[#333333] font-semibold">{product.title}</span>
        </div>
      </div>

      {/* Main Two-Column PDP Layout with Sticky Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
        {/* LEFT COLUMN: HD Product Image Stack (Scrolls vertically) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Focused HD Image */}
          <div className="relative rounded-2xl overflow-hidden bg-white border border-[#E3D5CA] shadow-sm">
            <img
              src={product.images[activeImageIndex]}
              alt={product.title}
              className="w-full h-[450px] sm:h-[600px] object-cover transition-all duration-500"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#333333] text-[#FAF6F2] text-xs uppercase tracking-widest px-3 py-1.5 rounded-full font-medium shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          {/* Image Thumbnail Selector Grid */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 h-24 sm:h-28 bg-white ${
                  activeImageIndex === idx ? 'border-[#8C7A5B] ring-2 ring-[#8C7A5B]/30' : 'border-[#E3D5CA] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Full Curation Narrative & Story */}
          <div className="bg-[#E3D5CA]/20 p-8 rounded-2xl border border-[#E3D5CA] space-y-4 mt-8">
            <div className="flex items-center gap-2 text-[#8C7A5B] font-semibold text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Curation Story</span>
            </div>
            <h3 className="font-serif text-2xl text-[#333333] font-normal">Why We Curated This Piece</h3>
            <p className="text-sm text-[#333333]/80 leading-relaxed font-light">
              {product.narrativeStory}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY PRODUCT SPOTLIGHT (Stays in view while scrolling HD images) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#E3D5CA] shadow-sm">
          {/* Category & Ratings */}
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-bold">
              {product.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#333333] leading-tight">
              {product.title}
            </h1>
            <p className="text-xs text-[#333333]/70 font-light">{product.subtitle}</p>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex text-[#8C7A5B] gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-[#8C7A5B]' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#333333]">{product.rating}</span>
              <span className="text-xs text-[#333333]/50">•</span>
              <span className="text-xs text-[#333333]/70 underline">{product.reviewCount} Client Reviews</span>
            </div>
          </div>

          {/* Pricing & Stock Status */}
          <div id="main-pdp-buy-section" className="py-4 border-y border-[#E3D5CA] flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className="font-serif font-bold text-3xl text-[#333333]">${product.price}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#333333]/40 line-through">
                  ${product.compareAtPrice}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                In Stock ({product.stockCount} units available)
              </span>
            </div>
          </div>

          {/* Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider text-[#333333] font-bold">
                Select Finish / Variant: <span className="text-[#8C7A5B] font-normal">{selectedVariant.name}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`p-3 rounded-xl text-xs font-medium border text-left flex items-center gap-2 transition-all ${
                      selectedVariant.id === v.id
                        ? 'border-[#8C7A5B] bg-[#8C7A5B]/10 text-[#333333] ring-1 ring-[#8C7A5B]'
                        : 'border-[#E3D5CA] bg-[#FAF6F2] text-[#333333]/80 hover:bg-[#E3D5CA]/30'
                    }`}
                  >
                    {v.colorHex && (
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: v.colorHex }}
                      />
                    )}
                    <span className="truncate">{v.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector & Main Sticky Add To Cart CTA */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#E3D5CA] rounded-full bg-[#FAF6F2] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-sm font-bold text-[#333333] hover:bg-[#E3D5CA]/50 rounded-full"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-bold text-[#333333]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-sm font-bold text-[#333333] hover:bg-[#E3D5CA]/50 rounded-full"
                >
                  +
                </button>
              </div>

              <button
                id="add-to-bag-pdp-btn"
                onClick={handleAdd}
                className="flex-1 bg-[#333333] hover:bg-[#8C7A5B] text-[#FAF6F2] py-4 rounded-full text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 shadow-md flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#E3D5CA]" />
                <span>Add To Bag — ${(product.price * quantity).toFixed(2)}</span>
              </button>
            </div>

            {/* Added Toast Notification */}
            <AnimatePresence>
              {addedToast && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-[#8C7A5B] text-white p-3 rounded-xl text-xs font-medium flex items-center justify-between shadow-lg"
                >
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4" /> Added {quantity}x "{product.title}" ({selectedVariant.name}) to your bag!
                  </span>
                  <button
                    onClick={() => onNavigate('shop')}
                    className="underline text-xs hover:text-white/80"
                  >
                    View Bag
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Key Product Features List */}
          <div className="pt-4 border-t border-[#E3D5CA] space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#333333] font-bold block mb-2">
              Key Highlights
            </span>
            <ul className="space-y-2 text-xs text-[#333333]/80 font-light">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#8C7A5B] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Accordion Specs & Care */}
          <div className="border-t border-[#E3D5CA] pt-4 space-y-3">
            <div className="border border-[#E3D5CA] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'specs' ? null : 'specs')}
                className="w-full p-4 text-left font-serif text-sm font-medium text-[#333333] flex items-center justify-between bg-[#FAF6F2]"
              >
                <span>Material & Specifications</span>
                {openAccordion === 'specs' ? <ChevronUp className="w-4 h-4 text-[#8C7A5B]" /> : <ChevronDown className="w-4 h-4 text-[#8C7A5B]" />}
              </button>
              {openAccordion === 'specs' && (
                <div className="p-4 bg-white text-xs space-y-2 border-t border-[#E3D5CA]">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
                      <span className="font-semibold text-[#333333]">{key}</span>
                      <span className="text-[#333333]/80 text-right">{val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border border-[#E3D5CA] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                className="w-full p-4 text-left font-serif text-sm font-medium text-[#333333] flex items-center justify-between bg-[#FAF6F2]"
              >
                <span>Shipping, Delivery & Returns</span>
                {openAccordion === 'shipping' ? <ChevronUp className="w-4 h-4 text-[#8C7A5B]" /> : <ChevronDown className="w-4 h-4 text-[#8C7A5B]" />}
              </button>
              {openAccordion === 'shipping' && (
                <div className="p-4 bg-white text-xs text-[#333333]/80 space-y-2 border-t border-[#E3D5CA]">
                  <p>• Dispatched within 24 hours from Kyoto or Oregon fulfillment hub.</p>
                  <p>• Complimentary express air courier delivery on orders over $150.</p>
                  <p>• 30-day trial period with pre-paid return labels included in box.</p>
                </div>
              )}
            </div>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px] text-[#333333]/70">
            <div className="p-2 bg-[#FAF6F2] rounded-lg border border-[#E3D5CA]">
              <Truck className="w-4 h-4 text-[#8C7A5B] mx-auto mb-1" />
              <span>Express Global Air</span>
            </div>
            <div className="p-2 bg-[#FAF6F2] rounded-lg border border-[#E3D5CA]">
              <ShieldCheck className="w-4 h-4 text-[#8C7A5B] mx-auto mb-1" />
              <span>Heirloom Warranty</span>
            </div>
            <div className="p-2 bg-[#FAF6F2] rounded-lg border border-[#E3D5CA]">
              <RotateCcw className="w-4 h-4 text-[#8C7A5B] mx-auto mb-1" />
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-[#E3D5CA] space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E3D5CA] pb-6">
          <div>
            <h3 className="font-serif text-2xl text-[#333333]">Client Reviews & Feedback</h3>
            <p className="text-xs text-[#333333]/70 mt-1">
              Real experiences from owners of the {product.title}.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-serif text-3xl font-bold text-[#333333]">{product.rating}</span>
            <div className="text-xs">
              <div className="flex text-[#8C7A5B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#8C7A5B]" />
                ))}
              </div>
              <span className="text-[#333333]/60">Based on {product.reviewCount} reviews</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {product.reviews.map((rev) => (
            <div key={rev.id} className="p-6 bg-[#FAF6F2] rounded-xl border border-[#E3D5CA] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex text-[#8C7A5B] gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#8C7A5B]" />
                  ))}
                </div>
                <span className="text-[11px] text-[#333333]/50">{rev.date}</span>
              </div>
              <h4 className="font-serif font-medium text-sm text-[#333333]">{rev.title}</h4>
              <p className="text-xs text-[#333333]/80 leading-relaxed font-light">{rev.comment}</p>
              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-[#E3D5CA]/50">
                <span className="font-bold text-[#333333]">{rev.author}</span>
                {rev.verified && (
                  <span className="text-[#8C7A5B] font-medium flex items-center gap-1">
                    <Check className="w-3 h-3" /> Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Curated Together Recommendations */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="text-left space-y-1">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-semibold">
              Harmonious Additions
            </span>
            <h3 className="font-serif text-2xl text-[#333333]">Frequently Curated Together</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onNavigate('product', rel.id)}
                className="bg-white rounded-2xl overflow-hidden border border-[#E3D5CA] hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between p-4"
              >
                <div className="relative h-48 rounded-xl overflow-hidden mb-3">
                  <img
                    src={rel.images[0]}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-medium text-[#333333] group-hover:text-[#8C7A5B] transition-colors">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#333333]/70 font-light mt-0.5 line-clamp-1">{rel.subtitle}</p>
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#E3D5CA]">
                    <span className="font-serif font-bold text-sm text-[#333333]">${rel.price}</span>
                    <span className="text-xs font-semibold text-[#8C7A5B] group-hover:underline">View →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Sticky Buy Bar (Appears when scrolled past main buy section) */}
      <AnimatePresence>
        {showStickyBottomBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF6F2]/95 backdrop-blur-md border-t border-[#E3D5CA] py-3.5 px-4 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={product.images[0]}
                  alt=""
                  className="w-12 h-12 object-cover rounded-lg border border-[#E3D5CA] shrink-0"
                />
                <div className="hidden sm:block">
                  <h4 className="font-serif font-medium text-sm text-[#333333] line-clamp-1">
                    {product.title}
                  </h4>
                  <p className="text-xs text-[#8C7A5B]">{selectedVariant.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-lg text-[#333333]">
                  ${(product.price * quantity).toFixed(2)}
                </span>
                <button
                  onClick={handleAdd}
                  className="bg-[#8C7A5B] hover:bg-[#8C7A5B]/90 text-white px-6 py-2.5 rounded-full text-xs font-medium uppercase tracking-widest transition-colors shadow-md flex items-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add To Bag</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
