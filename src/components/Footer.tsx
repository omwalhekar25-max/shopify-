import React, { useState } from 'react';
import { PageType } from '../types';
import { ArrowUpRight, Check, Shield, Truck, RotateCcw, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#333333] text-[#FAF6F2] pt-16 pb-12 border-t border-[#8C7A5B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#FAF6F2]/10 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-[#8C7A5B]/20 rounded-full text-[#E3D5CA]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-medium text-[#FAF6F2]">Global Express Dispatch</h4>
              <p className="text-xs text-[#FAF6F2]/70 mt-1">
                Direct tracked shipping from our Kyoto and Oregon fulfillment ateliers.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-[#8C7A5B]/20 rounded-full text-[#E3D5CA]">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-medium text-[#FAF6F2]">Heirloom Standard</h4>
              <p className="text-xs text-[#FAF6F2]/70 mt-1">
                Every item is rigorously tested for material durability and aesthetic permanence.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-[#8C7A5B]/20 rounded-full text-[#E3D5CA]">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-medium text-[#FAF6F2]">30-Day Hassle-Free Returns</h4>
              <p className="text-xs text-[#FAF6F2]/70 mt-1">
                Complimentary pre-paid return labels included with every order.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12">
          {/* Brand & Newsletter Column */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <h2 className="font-serif text-3xl tracking-[0.2em] font-normal text-[#FAF6F2] uppercase">
                AURELIA
              </h2>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-semibold mt-1">
                Curated General Store
              </p>
            </div>
            <p className="text-sm text-[#FAF6F2]/80 leading-relaxed max-w-md font-light">
              Curating functional heirloom objects, natural home textiles, precision coffee tools, and travel essentials designed to enrich daily living through thoughtful materials.
            </p>

            {/* Newsletter Form */}
            <div className="pt-2">
              <p className="text-xs font-medium uppercase tracking-wider text-[#E3D5CA] mb-2">
                Join The Aurelia Gazette
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#8C7A5B] bg-[#8C7A5B]/10 p-3 rounded-lg border border-[#8C7A5B]/30">
                  <Check className="w-4 h-4 text-[#8C7A5B]" />
                  <span>Thank you for subscribing. Expect curated seasonal editions.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-[#FAF6F2]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FAF6F2]/10 border border-[#FAF6F2]/20 rounded-lg pl-9 pr-3 py-2.5 text-xs text-[#FAF6F2] placeholder-[#FAF6F2]/40 focus:outline-none focus:border-[#8C7A5B] transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#8C7A5B] text-white hover:bg-[#8C7A5B]/80 px-4 py-2.5 rounded-lg text-xs font-medium uppercase tracking-wider transition-colors shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-serif text-sm tracking-wider uppercase text-[#E3D5CA] font-medium">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs text-[#FAF6F2]/80 font-light">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Storefront
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Our Ethos & Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('track')}
                  className="hover:text-[#8C7A5B] transition-colors flex items-center gap-1 text-[#E3D5CA]"
                >
                  Track Your Order <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-serif text-sm tracking-wider uppercase text-[#E3D5CA] font-medium">
              Client Service
            </h3>
            <ul className="space-y-2.5 text-xs text-[#FAF6F2]/80 font-light">
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  FAQ & Care Guides
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Contact Concierge
                </button>
              </li>
              <li>
                <span className="text-[#8C7A5B] font-medium block">Response Time</span>
                <span className="text-[11px] text-[#FAF6F2]/60">Under 4 Hours Daily</span>
              </li>
              <li>
                <span className="text-[#8C7A5B] font-medium block">Concierge Email</span>
                <span className="text-[11px] text-[#FAF6F2]/60">support@aurelia-store.com</span>
              </li>
            </ul>
          </div>

          {/* Mandatory Legal & Policies Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-sm tracking-wider uppercase text-[#E3D5CA] font-medium">
              Legal & Policies
            </h3>
            <ul className="space-y-2.5 text-xs text-[#FAF6F2]/80 font-light">
              <li>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shipping-policy')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Shipping & Delivery Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('refund-policy')}
                  className="hover:text-[#8C7A5B] transition-colors"
                >
                  Refund & Return Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#FAF6F2]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF6F2]/50 gap-4">
          <p>© {new Date().getFullYear()} Aurelia General Store Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>USD ($)</span>
            <span>Shopify Verified Storefront</span>
            <span className="text-[#8C7A5B]">Designed for Timeless Living</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
