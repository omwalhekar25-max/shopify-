import React, { useState } from 'react';
import { PageType } from '../types';
import { Mail, Clock, MapPin, CheckCircle2, Send, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    orderNumber: '',
    topic: 'General Inquiry',
    message: '',
  });

  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = 'TKT-' + Math.floor(10000 + Math.random() * 90000);
    setSubmittedTicket(ticketId);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">
          Client Concierge Service
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#333333] font-normal">
          We Are Here To Assist You
        </h1>
        <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
          Have a question regarding product care, custom sizing, or express shipment status? Speak directly with our dedicated client services team.
        </p>
      </div>

      {/* Grid Layout: Contact Form + Studio Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Studio Details & Response Commitment */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#333333] text-[#FAF6F2] p-8 rounded-2xl border border-[#8C7A5B]/40 shadow-xl space-y-6">
            <h2 className="font-serif text-2xl font-normal text-white border-b border-[#FAF6F2]/10 pb-4">
              Concierge Contact Info
            </h2>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#8C7A5B]/20 text-[#E3D5CA] rounded-lg shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#E3D5CA] uppercase tracking-wider">Expected Response Time</h4>
                  <p className="text-[#FAF6F2] font-semibold text-sm mt-0.5">Under 4 Hours Guaranteed</p>
                  <p className="text-[#FAF6F2]/60 text-[11px]">Active 7 days a week (08:00 – 22:00 UTC)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#8C7A5B]/20 text-[#E3D5CA] rounded-lg shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#E3D5CA] uppercase tracking-wider">Direct Client Support Email</h4>
                  <p className="text-[#FAF6F2] font-mono text-sm mt-0.5">support@aurelia-store.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#8C7A5B]/20 text-[#E3D5CA] rounded-lg shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#E3D5CA] uppercase tracking-wider">Heirloom Warranty Assistance</h4>
                  <p className="text-[#FAF6F2]/80 text-[11px] leading-relaxed">
                    Need a repair or care advice for brass or leather items? Include your order number in the form for priority routing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Physical Ateliers */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3D5CA] space-y-4 shadow-sm">
            <h3 className="font-serif text-lg text-[#333333] border-b border-[#E3D5CA] pb-3">
              Design Ateliers
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#333333]/80">
              <div className="space-y-1">
                <p className="font-bold text-[#333333] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#8C7A5B]" /> Kyoto Atelier
                </p>
                <p className="text-[11px] text-[#333333]/70">Higashiyama-ku, Kyoto 605-0000, Japan</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#333333] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#8C7A5B]" /> Oregon Studio
                </p>
                <p className="text-[11px] text-[#333333]/70">742 Timberland Way, Portland, OR 97201, USA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#E3D5CA] shadow-sm space-y-6">
          <h2 className="font-serif text-2xl text-[#333333] border-b border-[#E3D5CA] pb-4">
            Send Us A Message
          </h2>

          {submittedTicket ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#E3D5CA]/30 p-8 rounded-2xl border border-[#E3D5CA] text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-full bg-[#8C7A5B]/20 text-[#8C7A5B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="font-serif text-2xl text-[#333333]">Message Received</h3>
              <p className="text-xs text-[#333333]/80 leading-relaxed max-w-md mx-auto">
                Thank you, <strong className="text-[#333333]">{formData.name}</strong>. Your ticket identifier is <span className="font-mono font-bold text-[#8C7A5B]">{submittedTicket}</span>. A client advisor will reply to <span className="underline">{formData.email}</span> within 4 hours.
              </p>

              <button
                onClick={() => {
                  setSubmittedTicket(null);
                  setFormData({ name: '', email: '', orderNumber: '', topic: 'General Inquiry', message: '' });
                }}
                className="bg-[#333333] text-white px-6 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider hover:bg-[#8C7A5B] transition-colors"
              >
                Send Another Inquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="eleanor@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333] mb-1">
                    Order Reference # (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AUR-89210"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-[#333333] focus:outline-none focus:border-[#8C7A5B] uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333] mb-1">
                    Inquiry Category
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                  >
                    <option value="General Inquiry">General Store Inquiry</option>
                    <option value="Shipping & Tracking">Shipping & Transit Status</option>
                    <option value="Material & Care">Material & Brass Care Advice</option>
                    <option value="Warranty & Returns">Heirloom Warranty Claim</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333] mb-1">
                  How May We Assist You? *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Please describe your question or custom request in detail..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#333333] hover:bg-[#8C7A5B] text-white py-4 rounded-full text-xs font-medium uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#E3D5CA]" />
                <span>Submit Inquiry to Concierge</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
