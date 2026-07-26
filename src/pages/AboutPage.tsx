import React from 'react';
import { PageType } from '../types';
import { ShieldCheck, Compass, Award, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* Editorial Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">
          Our Brand Philosophy
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#333333] font-normal leading-tight">
          Curating Purpose in an Era of Mass Disposability
        </h1>
        <p className="text-base text-[#333333]/80 font-light leading-relaxed">
          Aurelia was born from a simple observation: modern general stores have traded longevity for speed. We exist to restore intent to the objects you touch every day.
        </p>
      </div>

      {/* Hero Visual Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E3D5CA] h-[380px] sm:h-[480px]">
        <img
          src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=80&w=1600"
          alt="Artisan Studio Workshop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#333333]/90 via-[#333333]/40 to-transparent flex items-end p-8 sm:p-12">
          <div className="text-white space-y-2 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.25em] bg-[#8C7A5B] text-white px-3 py-1 rounded-full font-semibold">
              Craft & Origin
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium">
              Every detail is deliberate. Every material has a story.
            </h2>
            <p className="text-xs text-[#E3D5CA] font-light">
              Kyoto Brass • Tuscan Vegetable Tanned Leather • Oregon Walnut Timber • Scottish Cashmere
            </p>
          </div>
        </div>
      </div>

      {/* Narrative Story Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C7A5B] font-bold">
            <Compass className="w-4 h-4" />
            <span>Why A General Store?</span>
          </div>
          <h2 className="font-serif text-3xl text-[#333333] font-normal">
            Fewer Things, Better Chosen.
          </h2>
          <p className="text-sm text-[#333333]/80 leading-relaxed font-light">
            In traditional general stores of the 19th century, the shopkeeper vetted every hammer, blanket, and kettle that entered the community. If a kettle leaked or a leather strap snapped, the shopkeeper answered for it personally.
          </p>
          <p className="text-sm text-[#333333]/80 leading-relaxed font-light">
            We operate on that exact same vintage accountability. Instead of listing 10,000 generic catalog items, we maintain a tight collection of under 20 masterwork essentials. Every single item undergoes a mandatory 90-day stress test in real daily home conditions before we greenlight it for our storefront.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-[#E3D5CA] space-y-6 shadow-sm">
          <h3 className="font-serif text-2xl text-[#333333] border-b border-[#E3D5CA] pb-4">
            The Aurelia Quality Manifesto
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#8C7A5B]/20 text-[#8C7A5B] rounded-lg shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#333333] text-sm">1. Living Materials Only</h4>
                <p className="text-[#333333]/70 font-light mt-0.5">
                  We forbid synthetic lacquers that chip over time. Our brass patinas naturally, our leather darkens gracefully, and our timber absorbs organic oils.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#8C7A5B]/20 text-[#8C7A5B] rounded-lg shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#333333] text-sm">2. Zero Drop-Shipping Guarantee</h4>
                <p className="text-[#333333]/70 font-light mt-0.5">
                  We inspect, hand-wrap, and dispatch every single order directly from our dedicated ateliers in Kyoto and Oregon.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#8C7A5B]/20 text-[#8C7A5B] rounded-lg shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#333333] text-sm">3. Lifetime Support & Heirloom Promise</h4>
                <p className="text-[#333333]/70 font-light mt-0.5">
                  If an item ever suffers a structural flaw under normal use, our studio will repair or replace it free of charge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Atelier Network */}
      <div className="bg-[#E3D5CA]/30 p-8 sm:p-12 rounded-3xl border border-[#E3D5CA] space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-bold">
            Direct Guild Relationships
          </span>
          <h2 className="font-serif text-3xl text-[#333333]">Where Our Collections Are Crafted</h2>
          <p className="text-xs text-[#333333]/70 font-light">
            We partner exclusively with family-owned heritage workshops with generational expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E3D5CA] space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#8C7A5B] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Kyoto, Japan</span>
            </div>
            <h3 className="font-serif font-medium text-lg text-[#333333]">Metalwork & Botanicals</h3>
            <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
              Precision brass spout calibration and steam-distilled Hinoki cypress bath oils harvested during forest restoration.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E3D5CA] space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#8C7A5B] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Tuscany, Italy</span>
            </div>
            <h3 className="font-serif font-medium text-lg text-[#333333]">Vegetable Tanned Hides</h3>
            <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
              Slow oak-bark tanning processes spanning 60 days to yield buttery, rich full-grain leather hides.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E3D5CA] space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#8C7A5B] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Oregon, USA</span>
            </div>
            <h3 className="font-serif font-medium text-lg text-[#333333]">FSC Timber Mill</h3>
            <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
              Sustainably harvested American Walnut desk shelves milled and finished with organic linseed oil.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E3D5CA] space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#8C7A5B] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Elgin, Scotland</span>
            </div>
            <h3 className="font-serif font-medium text-lg text-[#333333]">Cashmere & Wool Weaving</h3>
            <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
              Woven on vintage mechanical looms powered by pure local Scottish spring water for unmatched softness.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#333333] text-[#FAF6F2] rounded-3xl p-10 text-center space-y-6">
        <h2 className="font-serif text-3xl">Ready to Experience Aurelia?</h2>
        <p className="text-xs text-[#FAF6F2]/70 max-w-md mx-auto font-light">
          Explore our current catalog and discover why thousands of homes trust our curated standards.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-[#8C7A5B] hover:bg-[#8C7A5B]/90 text-white px-8 py-3.5 rounded-full text-xs font-medium uppercase tracking-widest transition-colors inline-flex items-center gap-2 shadow-md"
        >
          <span>Browse Curated Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
