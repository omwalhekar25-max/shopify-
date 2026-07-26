import React, { useState } from 'react';
import { MOCK_ORDERS } from '../data/mockOrders';
import { OrderTrackInfo, PageType } from '../types';
import { Search, Package, Truck, CheckCircle2, MapPin, Clock, ArrowRight, AlertCircle, Calendar, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TrackOrderPageProps {
  onNavigate: (page: PageType) => void;
}

export const TrackOrderPage: React.FC<TrackOrderPageProps> = ({ onNavigate }) => {
  const [orderQuery, setOrderQuery] = useState('AUR-89210');
  const [emailQuery, setEmailQuery] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<OrderTrackInfo | null>(MOCK_ORDERS['AUR-89210']);
  const [searched, setSearched] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const query = orderQuery.trim().toUpperCase();

    if (MOCK_ORDERS[query]) {
      setTrackedOrder(MOCK_ORDERS[query]);
      setSearched(true);
    } else {
      // Find by email or construct an active simulated order if query starts with AUR-
      const foundByEmail = Object.values(MOCK_ORDERS).find(
        (o) => o.email.toLowerCase() === emailQuery.trim().toLowerCase()
      );

      if (foundByEmail) {
        setTrackedOrder(foundByEmail);
        setSearched(true);
      } else if (query.startsWith('AUR-')) {
        // Generate a live simulated order status for any newly placed order
        const simOrder: OrderTrackInfo = {
          orderId: query,
          email: emailQuery || 'client@aurelia-store.com',
          customerName: 'Valued Client',
          status: 'In Processing',
          carrier: 'DHL Express Global',
          trackingNumber: 'DHL-SIM-' + Math.floor(100000 + Math.random() * 900000),
          estimatedDelivery: '3-4 Business Days',
          shippingAddress: 'Express Dispatch Address',
          steps: [
            {
              status: 'Order Placed & Confirmed',
              location: 'Aurelia Curated Fulfillment Center',
              timestamp: 'Today at 09:15 AM',
              completed: true,
            },
            {
              status: 'Inspected & Hand Packed in Linen Tissue',
              location: 'Kyoto Atelier, Japan',
              timestamp: 'Processing in progress',
              completed: true,
              current: true,
            },
            {
              status: 'International Courier Departure',
              location: 'Kansai Air Cargo Terminal',
              timestamp: 'Pending Flight Clearance',
              completed: false,
            },
            {
              status: 'Out for Local Delivery',
              location: 'Destination Postal Depot',
              timestamp: 'Scheduled',
              completed: false,
            },
          ],
          items: [
            {
              productTitle: 'Solid Brass & Stoneware Pour-Over Kettle',
              variantName: 'Raw Brass & Olive Wood',
              quantity: 1,
              price: 128,
              image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=400',
            },
          ],
        };
        setTrackedOrder(simOrder);
        setSearched(true);
      } else {
        setTrackedOrder(null);
        setSearched(true);
        setErrorMsg('No active package found for that Order ID. Please try one of our live demo orders below.');
      }
    }
  };

  const loadDemoOrder = (id: string) => {
    setOrderQuery(id);
    setTrackedOrder(MOCK_ORDERS[id]);
    setSearched(true);
    setErrorMsg('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#E3D5CA]/50 border border-[#8C7A5B]/30 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.2em] text-[#8C7A5B] font-semibold">
          <Truck className="w-3.5 h-3.5" />
          <span>Real-Time Express Dispatch Hub</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#333333] font-normal">
          Track Your Aurelia Shipment
        </h1>
        <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
          Enter your unique order reference code (e.g., <span className="font-semibold text-[#8C7A5B]">AUR-89210</span>) or email address below to inspect live courier milestones.
        </p>
      </div>

      {/* Quick Demo Click Chips */}
      <div className="bg-[#E3D5CA]/30 p-4 rounded-2xl border border-[#E3D5CA] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="font-medium text-[#333333] flex items-center gap-1.5">
          <Package className="w-4 h-4 text-[#8C7A5B]" />
          <span>Click to test sample live shipments:</span>
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {Object.keys(MOCK_ORDERS).map((id) => (
            <button
              key={id}
              onClick={() => loadDemoOrder(id)}
              className={`px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wider transition-all ${
                trackedOrder?.orderId === id
                  ? 'bg-[#333333] text-[#FAF6F2] border-[#333333]'
                  : 'bg-white text-[#8C7A5B] border-[#E3D5CA] hover:bg-[#E3D5CA]/50'
              }`}
            >
              {id} ({MOCK_ORDERS[id].status})
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Card */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E3D5CA] shadow-sm">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 space-y-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333]">
              Order Identifier Number
            </label>
            <input
              type="text"
              required
              placeholder="e.g. AUR-89210"
              value={orderQuery}
              onChange={(e) => setOrderQuery(e.target.value)}
              className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-sm text-[#333333] focus:outline-none focus:border-[#8C7A5B] uppercase font-mono tracking-wider"
            />
          </div>

          <div className="md:col-span-5 space-y-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333]">
              Customer Email (Optional)
            </label>
            <input
              type="email"
              placeholder="alex.rivera@example.com"
              value={emailQuery}
              onChange={(e) => setEmailQuery(e.target.value)}
              className="w-full bg-[#FAF6F2] border border-[#E3D5CA] rounded-xl p-3 text-sm text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-[#333333] hover:bg-[#8C7A5B] text-white py-3.5 rounded-xl text-xs font-medium uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Search className="w-4 h-4" />
              <span>Track</span>
            </button>
          </div>
        </form>
      </div>

      {/* Error State */}
      {errorMsg && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-800 text-xs flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Results Display */}
      {searched && trackedOrder && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Status Header Overview Card */}
          <div className="bg-[#333333] text-[#FAF6F2] p-8 rounded-2xl border border-[#8C7A5B]/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A5B] font-bold">
                  Order #{trackedOrder.orderId}
                </span>
                <span className="bg-[#8C7A5B] text-white text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                  {trackedOrder.status}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-normal text-white">
                Carrier: {trackedOrder.carrier}
              </h2>
              <p className="text-xs text-[#FAF6F2]/70 font-mono">
                Tracking Ref: <span className="text-[#E3D5CA] font-semibold">{trackedOrder.trackingNumber}</span>
              </p>
            </div>

            <div className="bg-[#FAF6F2]/10 p-4 rounded-xl border border-[#FAF6F2]/20 text-left space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#8C7A5B] font-medium">
                <Calendar className="w-4 h-4" />
                <span>Estimated Arrival</span>
              </div>
              <p className="font-serif font-bold text-lg text-white">
                {trackedOrder.estimatedDelivery}
              </p>
            </div>
          </div>

          {/* Timeline Milestones */}
          <div className="bg-white p-8 rounded-2xl border border-[#E3D5CA] shadow-sm space-y-6">
            <h3 className="font-serif text-xl text-[#333333] border-b border-[#E3D5CA] pb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#8C7A5B]" />
              <span>Shipment Activity Timeline</span>
            </h3>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E3D5CA]">
              {trackedOrder.steps.map((step, idx) => (
                <div key={idx} className="relative flex items-start gap-4">
                  {/* Dot */}
                  <div
                    className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      step.completed
                        ? 'bg-[#8C7A5B] border-[#8C7A5B] text-white'
                        : 'bg-white border-[#E3D5CA] text-transparent'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4
                        className={`font-serif font-medium text-sm ${
                          step.current ? 'text-[#8C7A5B] font-bold text-base' : 'text-[#333333]'
                        }`}
                      >
                        {step.status}
                      </h4>
                      <span className="text-[11px] text-[#333333]/50 font-mono">{step.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#333333]/70 font-light flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#8C7A5B]" />
                      <span>{step.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Contents & Destination */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-[#E3D5CA] shadow-sm space-y-4">
              <h3 className="font-serif text-lg text-[#333333] border-b border-[#E3D5CA] pb-3">
                Items in This Shipment
              </h3>
              <div className="space-y-3">
                {trackedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-2 rounded-xl bg-[#FAF6F2]">
                    <img
                      src={item.image}
                      alt={item.productTitle}
                      className="w-14 h-14 object-cover rounded-lg border border-[#E3D5CA]"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif font-medium text-xs text-[#333333]">
                        {item.productTitle}
                      </h4>
                      <p className="text-[11px] text-[#8C7A5B]">{item.variantName}</p>
                      <p className="text-[11px] text-[#333333]/60">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-serif font-bold text-sm text-[#333333]">
                      ${item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 bg-[#E3D5CA]/20 p-6 rounded-2xl border border-[#E3D5CA] space-y-4">
              <h3 className="font-serif text-lg text-[#333333] border-b border-[#E3D5CA] pb-3">
                Destination & Recipient
              </h3>
              <div className="text-xs text-[#333333]/80 space-y-2">
                <p>
                  <strong className="text-[#333333]">Recipient Name:</strong> {trackedOrder.customerName}
                </p>
                <p>
                  <strong className="text-[#333333]">Notification Email:</strong> {trackedOrder.email}
                </p>
                <p>
                  <strong className="text-[#333333]">Shipping Address:</strong> <br />
                  <span className="text-[#333333]/70">{trackedOrder.shippingAddress}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-[#E3D5CA]">
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full bg-[#333333] hover:bg-[#8C7A5B] text-white py-2.5 rounded-xl text-xs font-medium uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <span>Need Courier Assistance?</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
