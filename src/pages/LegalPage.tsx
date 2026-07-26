import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { ShieldCheck, FileText, Truck, RotateCcw, Lock, Check } from 'lucide-react';

interface LegalPageProps {
  initialTab?: PageType;
  onNavigate: (page: PageType) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ initialTab = 'privacy', onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'shipping-policy' | 'refund-policy'>('privacy');

  useEffect(() => {
    if (['privacy', 'terms', 'shipping-policy', 'refund-policy'].includes(initialTab)) {
      setActiveTab(initialTab as any);
    }
    window.scrollTo(0, 0);
  }, [initialTab]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">
          Shopify Compliance & Protection
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#333333] font-normal">
          Legal Terms & Store Policies
        </h1>
        <p className="text-xs text-[#333333]/70 font-light max-w-lg mx-auto">
          Transparent guidelines protecting buyer rights, data privacy, express dispatch rules, and returns.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center flex-wrap gap-2 border-b border-[#E3D5CA] pb-4">
        <button
          onClick={() => {
            setActiveTab('privacy');
            onNavigate('privacy');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
            activeTab === 'privacy'
              ? 'bg-[#333333] text-[#FAF6F2] shadow-sm'
              : 'bg-white border border-[#E3D5CA] text-[#333333]/80 hover:bg-[#E3D5CA]/40'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Privacy Policy</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('terms');
            onNavigate('terms');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
            activeTab === 'terms'
              ? 'bg-[#333333] text-[#FAF6F2] shadow-sm'
              : 'bg-white border border-[#E3D5CA] text-[#333333]/80 hover:bg-[#E3D5CA]/40'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Terms of Service</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('shipping-policy');
            onNavigate('shipping-policy');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
            activeTab === 'shipping-policy'
              ? 'bg-[#333333] text-[#FAF6F2] shadow-sm'
              : 'bg-white border border-[#E3D5CA] text-[#333333]/80 hover:bg-[#E3D5CA]/40'
          }`}
        >
          <Truck className="w-3.5 h-3.5" />
          <span>Shipping Policy</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('refund-policy');
            onNavigate('refund-policy');
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
            activeTab === 'refund-policy'
              ? 'bg-[#333333] text-[#FAF6F2] shadow-sm'
              : 'bg-white border border-[#E3D5CA] text-[#333333]/80 hover:bg-[#E3D5CA]/40'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Refund & Return Policy</span>
        </button>
      </div>

      {/* Main Content Box */}
      <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#E3D5CA] shadow-sm space-y-6 text-xs text-[#333333]/80 leading-relaxed font-light">
        {/* 1. PRIVACY POLICY */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="border-b border-[#E3D5CA] pb-4">
              <h2 className="font-serif text-2xl text-[#333333]">Privacy Policy</h2>
              <p className="text-[11px] text-[#8C7A5B] mt-1 font-mono">Last updated: July 2026</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">1. Information We Collect</h3>
              <p>
                When you visit or place an order on Aurelia General Store, we collect personal information necessary to fulfill your purchase, including your name, shipping address, billing address, email address, and phone number.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">2. How We Use Your Data</h3>
              <p>
                We use your information exclusively to process orders, generate live courier tracking numbers (via DHL Express / FedEx), send order status updates, and provide client support. We do not sell or rent your personal data to third-party advertisers.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">3. Payment Security & Encryption</h3>
              <p>
                All transaction details are encrypted using 256-bit SSL encryption. Payment data is processed through PCI-DSS Level 1 compliant gateway protocols. Aurelia never stores raw credit card numbers on local servers.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">4. Your GDPR & CCPA Rights</h3>
              <p>
                You have the right to access, rectify, or request deletion of your personal data at any time. To request a data export or complete erasure, email <strong className="text-[#333333]">support@aurelia-store.com</strong>.
              </p>
            </section>
          </div>
        )}

        {/* 2. TERMS OF SERVICE */}
        {activeTab === 'terms' && (
          <div className="space-y-6">
            <div className="border-b border-[#E3D5CA] pb-4">
              <h2 className="font-serif text-2xl text-[#333333]">Terms of Service</h2>
              <p className="text-[11px] text-[#8C7A5B] mt-1 font-mono">Shopify Merchant Standard • July 2026</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">1. Storefront Agreement</h3>
              <p>
                By accessing Aurelia General Store, you agree to be bound by these Terms of Service. All items listed are subject to availability. Prices and currency conversions ($ USD) are displayed clearly prior to checkout.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">2. Product Accuracy & Craft Variances</h3>
              <p>
                Our collections utilize handcrafted materials including raw unlacquered brass, natural vegetable-tanned hides, and FSC walnut timber. Natural grain variations, subtle brass patina tones, and leather creasing are characteristics of authentic materials and are not considered defects.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">3. Intellectual Property</h3>
              <p>
                All typography, photography, product design blueprints, and copy featured on this domain are the exclusive property of Aurelia General Store Inc.
              </p>
            </section>
          </div>
        )}

        {/* 3. SHIPPING POLICY */}
        {activeTab === 'shipping-policy' && (
          <div className="space-y-6">
            <div className="border-b border-[#E3D5CA] pb-4">
              <h2 className="font-serif text-2xl text-[#333333]">Shipping & Transit Policy</h2>
              <p className="text-[11px] text-[#8C7A5B] mt-1 font-mono">Global Express Courier Terms</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">1. Express Dispatch Timelines</h3>
              <p>
                Orders placed before 14:00 UTC are processed and dispatched the same business day from our Kyoto or Oregon fulfillment ateliers.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[#333333]/70 pt-1">
                <li>North America Express Air: 2–3 Business Days</li>
                <li>Europe & UK Express Courier: 3–4 Business Days</li>
                <li>Asia-Pacific Priority: 2 Business Days</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">2. Free Shipping Threshold</h3>
              <p>
                Complimentary express shipping is automatically applied at checkout to all orders exceeding $150.00 USD. Orders below $150 incur a flat express air rate of $15.00.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">3. Delivered Duty Paid (DDP)</h3>
              <p>
                All international shipments are delivered with duties and import taxes prepaid. You will never receive additional invoice demands from customs authorities.
              </p>
            </section>
          </div>
        )}

        {/* 4. REFUND & RETURN POLICY */}
        {activeTab === 'refund-policy' && (
          <div className="space-y-6">
            <div className="border-b border-[#E3D5CA] pb-4">
              <h2 className="font-serif text-2xl text-[#333333]">Refund & Return Policy</h2>
              <p className="text-[11px] text-[#8C7A5B] mt-1 font-mono">30-Day Heirloom Trial Guarantee</p>
            </div>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">1. 30-Day Risk-Free Trial</h3>
              <p>
                We invite you to live with every piece in your home for 30 days. If an item does not harmoniously fit your routine or space, you may return it in its original packaging for a 100% full refund.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">2. Pre-Paid Return Labels</h3>
              <p>
                Every Aurelia order parcel includes a printed, pre-paid return label. Simply repackage the item securely and drop it at any authorized DHL or FedEx service counter.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif font-semibold text-sm text-[#333333]">3. Damaged or Faulty Items Claim</h3>
              <p>
                In the rare event that an item suffers damage in transit, contact <strong className="text-[#333333]">support@aurelia-store.com</strong> within 7 days. We will dispatch a replacement parcel via overnight priority air.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
