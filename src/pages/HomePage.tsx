import React, { useRef } from 'react';
import { Product, PageType } from '../types';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Star, Sparkles, Compass, ShieldCheck, ChevronRight, Eye } from 'lucide-react';
import { SilkScrollSection } from '../components/SilkScrollSection';

interface HomePageProps {
  products: Product[];
  onNavigate: (page: PageType, productId?: string) => void;
  onAddToCart: (product: Product, variant: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onNavigate,
  onAddToCart,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Animation setup
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(heroScroll, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0]);

  const { scrollYProgress: quoteScroll } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  });

  const quoteY = useTransform(quoteScroll, [0, 1], [-40, 40]);

  const bestSellers = products.slice(0, 4);
  const featuredKettle = products.find((p) => p.id === 'aur-001') || products[0];

  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. HERO SECTION: Editorial Parallax Intro */}
      <section ref={heroRef} className="relative min-h-[85vh] flex items-center justify-center pt-8 overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#E3D5CA]/50 border border-[#8C7A5B]/30 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.2em] text-[#8C7A5B] font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Autumn / Winter 2026 Curation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#333333] leading-[1.1] tracking-tight"
            >
              Heirloom Objects <br />
              <span className="italic font-light text-[#8C7A5B]">for Thoughtful Living</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#333333]/80 font-light max-w-lg leading-relaxed"
            >
              A general store designed around purpose. We source cold-forged brass, vegetable-tanned hides, and hand-milled timber directly from master workshops.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                id="hero-explore-btn"
                onClick={() => onNavigate('shop')}
                className="bg-[#333333] hover:bg-[#8C7A5B] text-[#FAF6F2] px-8 py-4 rounded-full text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 shadow-md flex items-center gap-3 group"
              >
                <span>Explore Storefront</span>
                <ArrowRight className="w-4 h-4 text-[#E3D5CA] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-story-btn"
                onClick={() => onNavigate('about')}
                className="bg-transparent hover:bg-[#E3D5CA]/40 text-[#333333] px-6 py-4 rounded-full text-xs font-medium uppercase tracking-[0.2em] border border-[#E3D5CA] transition-colors"
              >
                Read Brand Ethos
              </button>
            </motion.div>
          </div>

          {/* Hero Right Media Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E3D5CA] bg-white group cursor-pointer" onClick={() => onNavigate('product', featuredKettle.id)}>
              <img
                src={featuredKettle.images[0]}
                alt={featuredKettle.title}
                className="w-full h-[480px] sm:h-[560px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#333333]/80 via-transparent to-transparent opacity-90" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
                <span className="text-[10px] uppercase tracking-[0.3em] bg-[#8C7A5B] text-white px-3 py-1 rounded-full font-semibold">
                  {featuredKettle.badge || 'Editorial Highlight'}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium">{featuredKettle.title}</h3>
                <p className="text-xs text-[#E3D5CA] font-light max-w-md line-clamp-2">
                  {featuredKettle.subtitle}
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <span className="font-serif font-semibold text-lg text-white">${featuredKettle.price}</span>
                  <span className="text-xs font-medium uppercase tracking-widest text-[#E3D5CA] flex items-center gap-1 group-hover:underline">
                    View Product Spotlight <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SILK FRAME SCROLL ANIMATION SECTION */}
      <SilkScrollSection onNavigate={onNavigate} />

      {/* 2. HORIZONTAL SCROLL GALLERY SECTION */}
      <section className="space-y-8 bg-[#E3D5CA]/20 py-16 border-y border-[#E3D5CA]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-semibold">
              Curated Lookbook
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#333333] font-normal mt-1">
              Horizontal Scroll Showcase
            </h2>
            <p className="text-xs text-[#333333]/70 font-light mt-1">
              Swipe or scroll horizontally to inspect handpicked general store drops.
            </p>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs uppercase tracking-widest text-[#8C7A5B] hover:text-[#333333] font-medium flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <span>View Full Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Scroll Gallery Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory">
            {products.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -6 }}
                className="min-w-[280px] sm:min-w-[340px] bg-white rounded-2xl overflow-hidden border border-[#E3D5CA] shadow-sm hover:shadow-xl transition-all duration-300 snap-start flex flex-col cursor-pointer group"
                onClick={() => onNavigate('product', product.id)}
              >
                <div className="relative h-64 overflow-hidden bg-[#FAF6F2]">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-[#333333] text-[#FAF6F2] text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-medium">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="p-2 bg-white/90 rounded-full text-[#333333] shadow-md block">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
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

                  <div className="pt-2 border-t border-[#E3D5CA]/50 flex items-center justify-between">
                    <span className="font-serif font-semibold text-base text-[#333333]">
                      ${product.price}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product, product.variants[0]);
                      }}
                      className="text-xs uppercase tracking-wider font-semibold text-[#8C7A5B] hover:text-[#333333] transition-colors"
                    >
                      + Quick Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL PARALLAX ETHOS BANNER */}
      <section ref={parallaxRef} className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          style={{ y: quoteY }}
          className="bg-[#333333] text-[#FAF6F2] rounded-3xl p-10 sm:p-16 md:p-20 shadow-2xl relative overflow-hidden border border-[#8C7A5B]/40 text-center space-y-8"
        >
          <Compass className="w-10 h-10 text-[#8C7A5B] mx-auto opacity-80" />
          
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal leading-snug max-w-3xl mx-auto">
            "We reject the ephemeral. Objects should earn their place in your life by outlasting trends and aging with dignity."
          </h2>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">
              The Aurelia Curation Manifesto
            </p>
            <p className="text-xs text-[#FAF6F2]/60 font-light">
              Crafted across Kyoto, Stockholm, and Oregon
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 bg-[#8C7A5B] hover:bg-[#8C7A5B]/90 text-white px-8 py-3.5 rounded-full text-xs font-medium uppercase tracking-widest transition-colors shadow-md"
            >
              <span>Explore Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* 4. BEST SELLERS GRID WITH STICKY QUICK ADD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-semibold">
            Storefront Highlights
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#333333] font-normal">
            Bestselling Everyday Instruments
          </h2>
          <p className="text-sm text-[#333333]/70 font-light max-w-xl mx-auto">
            Tested for ergonomics, durability, and understated elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden border border-[#E3D5CA] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => onNavigate('product', product.id)}
            >
              <div className="relative h-64 overflow-hidden bg-[#FAF6F2]">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-medium text-[#333333] shadow-sm">
                  <Star className="w-3 h-3 text-[#8C7A5B] fill-[#8C7A5B]" />
                  <span>{product.rating}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8C7A5B] font-bold">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-base font-medium text-[#333333] group-hover:text-[#8C7A5B] transition-colors mt-0.5">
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
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product, product.variants[0]);
                    }}
                    className="bg-[#333333] hover:bg-[#8C7A5B] text-white px-3.5 py-2 rounded-full text-[11px] font-medium uppercase tracking-wider transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. PRESS & CLIENT REVIEWS */}
      <section className="bg-[#E3D5CA]/30 py-16 border-t border-[#E3D5CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-semibold">
              Verified Praise
            </span>
            <h2 className="font-serif text-3xl text-[#333333]">What Discerning Buyers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-8 rounded-2xl border border-[#E3D5CA] space-y-4 shadow-sm">
              <div className="flex text-[#8C7A5B] gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#8C7A5B]" />
                ))}
              </div>
              <p className="text-sm text-[#333333]/80 font-serif italic leading-relaxed">
                "The Pour-Over kettle arrived wrapped like a gift from a high-end Tokyo atelier. The water stream accuracy transformed my coffee routine completely."
              </p>
              <div>
                <p className="text-xs font-bold text-[#333333]">Eleanor Vance</p>
                <p className="text-[11px] text-[#8C7A5B]">Verified Purchaser • San Francisco</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#E3D5CA] space-y-4 shadow-sm">
              <div className="flex text-[#8C7A5B] gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#8C7A5B]" />
                ))}
              </div>
              <p className="text-sm text-[#333333]/80 font-serif italic leading-relaxed">
                "The waxed canvas duffel is the finest bag I have owned. Carried it across Europe for 3 weeks and the leather patina gets better every day."
              </p>
              <div>
                <p className="text-xs font-bold text-[#333333]">Julian Thorne</p>
                <p className="text-[11px] text-[#8C7A5B]">Verified Purchaser • London</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#E3D5CA] space-y-4 shadow-sm">
              <div className="flex text-[#8C7A5B] gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#8C7A5B]" />
                ))}
              </div>
              <p className="text-sm text-[#333333]/80 font-serif italic leading-relaxed">
                "Fast tracked delivery, pristine organic packaging, and zero plastic waste. Aurelia represents modern retail at its finest."
              </p>
              <div>
                <p className="text-xs font-bold text-[#333333]">Sora Takahashi</p>
                <p className="text-[11px] text-[#8C7A5B]">Verified Purchaser • Kyoto</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
