import React, { useState } from 'react';
import { CartItem, PageType } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck, CheckCircle2, ShieldCheck, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onNavigate: (page: PageType, productId?: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
  onClearCart,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'success'>('cart');
  const [copiedTracking, setCopiedTracking] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: 'Alex',
    lastName: 'Rivera',
    email: 'alex.rivera@example.com',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    state: 'CA',
    zip: '94107',
  });

  const [createdOrderId, setCreatedOrderId] = useState('');

  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const freeShippingThreshold = 150;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleStartCheckout = () => {
    setCheckoutStep('details');
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = 'AUR-' + Math.floor(10000 + Math.random() * 90000);
    setCreatedOrderId(generated);
    setCheckoutStep('success');
    onClearCart();
  };

  const copyOrder = () => {
    navigator.clipboard.writeText(createdOrderId);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#333333]/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#FAF6F2] shadow-2xl flex flex-col border-l border-[#E3D5CA]"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-[#E3D5CA] flex items-center justify-between bg-[#FAF6F2]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#8C7A5B]" />
                <h3 className="font-serif text-lg font-medium text-[#333333]">
                  {checkoutStep === 'cart' && `Your Shopping Bag (${cart.reduce((a, b) => a + b.quantity, 0)})`}
                  {checkoutStep === 'details' && 'Express Checkout'}
                  {checkoutStep === 'success' && 'Order Confirmed'}
                </h3>
              </div>
              <button
                id="cart-close-btn"
                onClick={() => {
                  setCheckoutStep('cart');
                  onClose();
                }}
                className="p-1.5 rounded-full text-[#333333]/60 hover:text-[#333333] hover:bg-[#E3D5CA]/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            {checkoutStep === 'cart' && cart.length > 0 && (
              <div className="bg-[#E3D5CA]/30 px-6 py-3 border-b border-[#E3D5CA]">
                <div className="flex items-center justify-between text-xs text-[#333333] font-medium mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#8C7A5B]" />
                    {amountForFreeShipping === 0 ? (
                      <span className="text-[#8C7A5B] font-semibold">You unlocked Free Express Shipping!</span>
                    ) : (
                      `Add $${amountForFreeShipping.toFixed(2)} more for Free Shipping`
                    )}
                  </span>
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full bg-[#E3D5CA] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#8C7A5B] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Main Cart Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {checkoutStep === 'cart' && (
                <>
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-[#E3D5CA]/40 flex items-center justify-center text-[#8C7A5B]">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <h4 className="font-serif text-xl font-medium text-[#333333]">Your bag is currently empty</h4>
                      <p className="text-xs text-[#333333]/70 max-w-xs leading-relaxed">
                        Discover our handpicked collection of functional stoneware, leather duffels, and workstation design objects.
                      </p>
                      <button
                        onClick={() => {
                          onClose();
                          onNavigate('shop');
                        }}
                        className="mt-2 bg-[#333333] text-[#FAF6F2] hover:bg-[#8C7A5B] px-6 py-3 rounded-full text-xs font-medium uppercase tracking-widest transition-colors shadow-sm"
                      >
                        Explore Collection
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div
                          key={`${item.product.id}-${item.selectedVariant.id}`}
                          className="flex gap-4 p-3 bg-white rounded-xl border border-[#E3D5CA]/80 shadow-sm"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-20 h-20 object-cover rounded-lg border border-[#E3D5CA]"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4
                                  onClick={() => {
                                    onClose();
                                    onNavigate('product', item.product.id);
                                  }}
                                  className="font-serif text-sm font-medium text-[#333333] hover:text-[#8C7A5B] cursor-pointer transition-colors line-clamp-1"
                                >
                                  {item.product.title}
                                </h4>
                                <button
                                  onClick={() => onRemoveItem(item.product.id, item.selectedVariant.id)}
                                  className="text-[#333333]/40 hover:text-red-600 transition-colors"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                              <p className="text-[11px] text-[#8C7A5B] mt-0.5">
                                Variant: {item.selectedVariant.name}
                              </p>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                              {/* Quantity Modifier */}
                              <div className="flex items-center border border-[#E3D5CA] rounded-md bg-[#FAF6F2]">
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.selectedVariant.id, -1)}
                                  className="p-1 text-[#333333]/70 hover:text-[#333333]"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-semibold text-[#333333]">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.selectedVariant.id, 1)}
                                  className="p-1 text-[#333333]/70 hover:text-[#333333]"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="font-serif font-semibold text-sm text-[#333333]">
                                ${item.product.price * item.quantity}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Step 2: Shipping Form */}
              {checkoutStep === 'details' && (
                <form id="checkout-form" onSubmit={handleCompleteOrder} className="space-y-4 text-xs">
                  <div className="bg-[#E3D5CA]/30 p-3 rounded-lg flex items-center gap-2 text-[#8C7A5B]">
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <span>Instant Shopify Simulated Checkout with Live Tracking Number</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                      Email Address (Order Tracking Notifications)
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                      Shipping Street Address
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-[#333333]/80 mb-1">
                        Zip Code
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.zip}
                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        className="w-full bg-white border border-[#E3D5CA] rounded-lg p-2.5 text-[#333333] focus:outline-none focus:border-[#8C7A5B]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E3D5CA] space-y-1.5 text-xs text-[#333333]/80">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#8C7A5B] font-medium">
                      <span>Shipping (Express Air)</span>
                      <span>{subtotal >= 150 ? 'FREE' : '$15.00'}</span>
                    </div>
                    <div className="flex justify-between font-serif font-bold text-sm text-[#333333] pt-2 border-t border-[#E3D5CA]">
                      <span>Total Due</span>
                      <span>${(subtotal + (subtotal >= 150 ? 0 : 15)).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="px-4 py-3 rounded-xl border border-[#E3D5CA] text-[#333333] hover:bg-[#E3D5CA]/40 font-medium uppercase tracking-wider text-[11px]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#8C7A5B] hover:bg-[#8C7A5B]/90 text-white py-3 rounded-xl font-medium uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>Pay & Place Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Success Confirmation */}
              {checkoutStep === 'success' && (
                <div className="text-center py-6 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#8C7A5B]/20 flex items-center justify-center text-[#8C7A5B] mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div>
                    <h4 className="font-serif text-2xl text-[#333333] font-normal">
                      Thank You, {formData.firstName}!
                    </h4>
                    <p className="text-xs text-[#333333]/70 mt-1">
                      Your order has been logged into the Aurelia dispatch stream.
                    </p>
                  </div>

                  {/* Order ID Box */}
                  <div className="bg-[#E3D5CA]/40 p-4 rounded-xl border border-[#E3D5CA] flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#8C7A5B] font-semibold">
                      Your Unique Order Number
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-2xl text-[#333333] tracking-wider">
                        {createdOrderId}
                      </span>
                      <button
                        onClick={copyOrder}
                        className="p-1.5 bg-white rounded-md border border-[#E3D5CA] hover:bg-[#E3D5CA]/60 text-[#333333] transition-colors"
                        title="Copy order ID"
                      >
                        {copiedTracking ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[11px] text-[#333333]/60">
                      Use this code anytime on our <strong className="text-[#8C7A5B]">Track Your Order</strong> page.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      onClick={() => {
                        onClose();
                        onNavigate('track');
                        setCheckoutStep('cart');
                      }}
                      className="w-full bg-[#8C7A5B] text-white hover:bg-[#8C7A5B]/90 py-3 rounded-xl text-xs font-medium uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Track This Order Live</span>
                    </button>

                    <button
                      onClick={() => {
                        onClose();
                        onNavigate('shop');
                        setCheckoutStep('cart');
                      }}
                      className="w-full bg-[#333333] text-[#FAF6F2] hover:bg-[#333333]/90 py-3 rounded-xl text-xs font-medium uppercase tracking-widest transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer Summary (In Cart View) */}
            {checkoutStep === 'cart' && cart.length > 0 && (
              <div className="p-6 border-t border-[#E3D5CA] bg-[#FAF6F2] space-y-4">
                <div className="space-y-2 text-xs text-[#333333]/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-serif font-semibold text-[#333333]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#8C7A5B]">
                    <span>Estimated Shipping</span>
                    <span>{subtotal >= 150 ? 'Free' : '$15.00 calculated at checkout'}</span>
                  </div>
                </div>

                <button
                  id="checkout-proceed-btn"
                  onClick={handleStartCheckout}
                  className="w-full bg-[#8C7A5B] hover:bg-[#8C7A5B]/90 text-white py-3.5 rounded-full text-xs font-medium uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <span>Proceed to Express Checkout (${subtotal.toFixed(2)})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
