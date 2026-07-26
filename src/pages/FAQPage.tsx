import React, { useState } from 'react';
import { PageType } from '../types';
import { Search, ChevronDown, ChevronUp, HelpCircle, Truck, ShieldCheck, Box, RefreshCw, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQPageProps {
  onNavigate: (page: PageType) => void;
}

interface FAQItem {
  question: string;
  answer: string;
  category: 'Shipping' | 'Sourcing & Materials' | 'Care & Sizing' | 'Packaging' | 'Returns';
}

const FAQS: FAQItem[] = [
  {
    category: 'Shipping',
    question: 'How long does global express delivery take?',
    answer: 'Standard express dispatch takes 24 hours. Transit times vary by region: North America (2-3 business days), Europe (3-4 business days), Asia-Pacific (2 business days). All orders are shipped via DHL Express or FedEx Priority with full door-to-door GPS tracking.',
  },
  {
    category: 'Shipping',
    question: 'Do I need to pay import duties or customs taxes?',
    answer: 'No. All prices shown on Aurelia are Delivered Duty Paid (DDP). We handle all import fees, VAT, and customs declarations on your behalf so there are zero surprise charges upon delivery.',
  },
  {
    category: 'Sourcing & Materials',
    question: 'Where are your solid brass and stoneware items manufactured?',
    answer: 'Our brass and stoneware items are handcrafted in small artisanal workshops in Kyoto, Japan. Spouts are hydro-calibrated for laminar water flow, and solid unlacquered brass is used so it develops a rich natural patina over time.',
  },
  {
    category: 'Sourcing & Materials',
    question: 'Are the leather products ethically sourced and vegetable tanned?',
    answer: 'Yes. Our leather bags and accessories use 100% vegetable-tanned full-grain cowhide from family-owned tanneries in Santa Croce sull’Arno, Italy. Vegetable tanning uses natural plant tannins (oak bark and chestnut) rather than harsh toxic chromium chemicals.',
  },
  {
    category: 'Care & Sizing',
    question: 'How do I care for solid walnut and unlacquered brass items?',
    answer: 'For walnut timber, wipe with a dry soft cloth and re-apply natural linseed oil once every 6 months to preserve deep grain warmth. For brass, allow the natural patina to develop or restore bright shine using soft cotton and mild lemon juice.',
  },
  {
    category: 'Care & Sizing',
    question: 'What are the dimensions and capacity of the weekender duffel?',
    answer: 'The weekender bag measures 52cm x 28cm x 26cm (42L capacity). It complies with all major airline carry-on guidelines and fits comfortably under economy seats or in overhead bins.',
  },
  {
    category: 'Packaging',
    question: 'Is Aurelia packaging plastic-free and gift-ready?',
    answer: '100% yes. Every order arrives encased in unbleached organic linen tissue, secured with natural cotton tape, and shipped in recycled corrugated card boxes. No plastic bubble wrap or styrofoam peanuts are ever used.',
  },
  {
    category: 'Returns',
    question: 'What is your 30-day return and trial policy?',
    answer: 'We want you to live with every piece before deciding. Every order includes a 30-day risk-free trial. If an item does not suit your space, use the complimentary pre-paid return label inside the box for a full refund.',
  },
];

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = ['All', 'Shipping', 'Sourcing & Materials', 'Care & Sizing', 'Packaging', 'Returns'];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">
          Client Knowledge Base
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#333333] font-normal">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-[#333333]/70 font-light max-w-lg mx-auto">
          Everything you need to know about material sourcing, global express transit, sizing guidelines, and eco-packaging.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-xl mx-auto">
        <Search className="w-5 h-5 text-[#8C7A5B] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search questions by keyword (e.g., shipping, brass, leather, returns)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-[#E3D5CA] rounded-full pl-12 pr-4 py-3.5 text-xs text-[#333333] focus:outline-none focus:border-[#8C7A5B] shadow-sm"
        />
      </div>

      {/* Category Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-[#333333] text-[#FAF6F2] shadow-sm'
                : 'bg-white border border-[#E3D5CA] text-[#333333]/80 hover:bg-[#E3D5CA]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-[#E3D5CA] space-y-3">
            <HelpCircle className="w-8 h-8 text-[#8C7A5B] mx-auto" />
            <h3 className="font-serif text-lg text-[#333333]">No matching answers found</h3>
            <p className="text-xs text-[#333333]/70">
              Try adjusting your search terms or contact our concierge directly.
            </p>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E3D5CA] overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left font-serif text-base font-medium text-[#333333] flex items-center justify-between gap-4 bg-white hover:bg-[#FAF6F2]/60 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs uppercase tracking-wider text-[#8C7A5B] font-sans font-bold bg-[#8C7A5B]/10 px-2.5 py-1 rounded-md shrink-0">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#8C7A5B] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#8C7A5B] shrink-0" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-[#E3D5CA] px-6 py-5 bg-[#FAF6F2]/40"
                    >
                      <p className="text-xs text-[#333333]/80 leading-relaxed font-light">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>

      {/* Still Have Questions Box */}
      <div className="bg-[#E3D5CA]/30 p-8 rounded-2xl border border-[#E3D5CA] text-center space-y-4">
        <Mail className="w-8 h-8 text-[#8C7A5B] mx-auto" />
        <h3 className="font-serif text-xl text-[#333333]">Have a question not listed here?</h3>
        <p className="text-xs text-[#333333]/70 max-w-md mx-auto">
          Our client support team responds in less than 4 hours daily. We are delighted to assist with sizing or care advice.
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="bg-[#333333] hover:bg-[#8C7A5B] text-white px-6 py-3 rounded-full text-xs font-medium uppercase tracking-widest transition-colors inline-flex items-center gap-2"
        >
          <span>Contact Support Concierge</span>
        </button>
      </div>
    </div>
  );
};
