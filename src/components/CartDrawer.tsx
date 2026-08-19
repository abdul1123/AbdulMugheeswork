import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, ShieldCheck, Tag, ArrowRight, Check, CreditCard, Lock, Sparkles } from 'lucide-react';
import { CartItem } from '../types';
import { formatAUD } from '../utils/pricing';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [promoApplied, setPromoApplied] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Checkout form modal state
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isRushOrder, setIsRushOrder] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'VIC',
    postcode: '',
    notes: '',
  });

  const rawSubtotal = cart.reduce((sum, item) => sum + item.priceAUD * item.quantity, 0);
  const discountAmount = Math.round(rawSubtotal * (discountPercent / 100));
  const rushFee = isRushOrder ? 65 : 0;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount + rushFee);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    const code = promoCode.trim().toUpperCase();

    if (code === 'NEON10') {
      setDiscountPercent(10);
      setPromoApplied('NEON10 (10% OFF applied)');
    } else if (code === 'MELB15' || code === 'MELB20') {
      setDiscountPercent(15);
      setPromoApplied('MELB15 (15% Melbourne Special applied)');
    } else {
      setPromoError('Invalid code. Try "NEON10" for 10% off your sign!');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const fakeOrderNum = `NN-AU-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(fakeOrderNum);
    setCheckoutComplete(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Your Neon Bag</h3>
                <p className="text-xs text-slate-400">{cart.length} unique items</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-emerald-950/40 px-5 py-2.5 border-b border-slate-800 flex items-center gap-2 text-xs text-emerald-400 font-medium">
            <Truck className="w-4 h-4 shrink-0" />
            <span>🎉 You qualify for <strong>FREE Insured Express Delivery</strong> Australia-wide!</span>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {checkoutComplete ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black text-white">Order Confirmed!</h4>
                <div className="inline-block px-3 py-1 rounded-full bg-slate-800 text-pink-400 font-mono text-xs font-bold border border-slate-700">
                  Order #{orderNumber}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xs mx-auto leading-relaxed">
                  Thank you <strong>{shippingForm.firstName || 'Customer'}</strong>! We’ve sent your tax invoice and StarTrack dispatch tracking link to <strong>{shippingForm.email || 'your email'}</strong>.
                </p>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 text-left space-y-1">
                  <div><strong>Melbourne Workshop Status:</strong> Queued for Fabrication</div>
                  <div><strong>Estimated Dispatch:</strong> {isRushOrder ? '3 Business Days (Express Rush)' : '5–7 Business Days'}</div>
                  <div><strong>Warranty:</strong> 2-Year Full Coverage Active</div>
                </div>
                <button
                  onClick={() => {
                    setCheckoutComplete(false);
                    setIsCheckingOut(false);
                    onClose();
                  }}
                  className="w-full py-3 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold uppercase tracking-wider"
                >
                  Continue Shopping
                </button>
              </div>
            ) : isCheckingOut ? (
              /* Checkout Form View */
              <form onSubmit={handlePlaceOrder} className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-pink-400">
                    Express Checkout (AUD)
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="text-xs text-slate-400 hover:text-white underline"
                  >
                    Back to Bag
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-300 font-bold block mb-1">First Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah"
                        value={shippingForm.firstName}
                        onChange={(e) => setShippingForm({ ...shippingForm, firstName: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                      />
                    </div>
                    <div>
                      <label className="text-slate-300 font-bold block mb-1">Last Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Smith"
                        value={shippingForm.lastName}
                        onChange={(e) => setShippingForm({ ...shippingForm, lastName: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com.au"
                      value={shippingForm.email}
                      onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Phone Number (For Courier) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="0412 345 678"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Street Address *</label>
                    <input
                      type="text"
                      required
                      placeholder="123 Collins Street"
                      value={shippingForm.address}
                      onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-slate-300 font-bold block mb-1">City / Suburb *</label>
                      <input
                        type="text"
                        required
                        placeholder="Melbourne"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                      />
                    </div>
                    <div>
                      <label className="text-slate-300 font-bold block mb-1">State *</label>
                      <select
                        value={shippingForm.state}
                        onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                      >
                        <option value="VIC">VIC</option>
                        <option value="NSW">NSW</option>
                        <option value="QLD">QLD</option>
                        <option value="WA">WA</option>
                        <option value="SA">SA</option>
                        <option value="TAS">TAS</option>
                        <option value="ACT">ACT</option>
                        <option value="NT">NT</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-300 font-bold block mb-1">Postcode *</label>
                      <input
                        type="text"
                        required
                        placeholder="3000"
                        value={shippingForm.postcode}
                        onChange={(e) => setShippingForm({ ...shippingForm, postcode: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white focus:border-pink-500"
                      />
                    </div>
                  </div>

                  {/* Priority Rush Option */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={isRushOrder}
                        onChange={(e) => setIsRushOrder(e.target.checked)}
                        className="w-4 h-4 accent-pink-500 rounded"
                      />
                      <div>
                        <div className="font-bold text-white">Priority 3-Day Rush Production</div>
                        <div className="text-[10px] text-slate-400">Urgent event / wedding dispatch (+ $65)</div>
                      </div>
                    </div>
                    <span className="font-bold text-pink-400">+$65</span>
                  </label>

                  {/* Payment Simulator */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="font-bold text-slate-200 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        Secure 256-Bit Encrypted Payment
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                      <span>Card / Apple Pay / Afterpay</span>
                      <span className="text-emerald-400 font-bold">AU Direct Processing</span>
                    </div>
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Place Order • {formatAUD(finalTotal)}</span>
                </button>
              </form>
            ) : cart.length === 0 ? (
              /* Empty State */
              <div className="py-16 text-center space-y-3">
                <div className="p-4 rounded-full bg-slate-950 text-slate-500 w-16 h-16 flex items-center justify-center mx-auto border border-slate-800">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-white text-base">Your Bag is Empty</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Use our live Custom Neon Studio or choose from our best sellers to create your statement piece.
                </p>
              </div>
            ) : (
              /* Cart Item List */
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-white text-sm">{item.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                          <span 
                            className="inline-block w-2.5 h-2.5 rounded-full" 
                            style={{ backgroundColor: item.colorHex }} 
                          />
                          <span>{item.colorName}</span>
                          <span>•</span>
                          <span>{item.sizeName} ({item.dimensions})</span>
                        </div>
                        {item.dimmerName && (
                          <div className="text-[11px] text-pink-400 mt-0.5">
                            {item.dimmerName}
                          </div>
                        )}
                        {item.isOutdoor && (
                          <div className="text-[10px] text-cyan-400 font-medium">
                            ✓ IP67 Waterproof Outdoor Seal
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                      {/* Quantity modifier */}
                      <div className="flex items-center gap-2 bg-slate-900 rounded-lg border border-slate-800 px-2 py-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="text-slate-400 hover:text-white p-0.5"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white px-1">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="text-slate-400 hover:text-white p-0.5"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="font-extrabold text-sm text-white">
                        {formatAUD(item.priceAUD * item.quantity)}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Promo Code Box */}
                <form onSubmit={applyPromo} className="pt-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. NEON10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white uppercase focus:border-pink-500"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <div className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                      <Check className="w-3 h-3" /> {promoApplied}
                    </div>
                  )}
                  {promoError && (
                    <div className="text-[11px] text-red-400 font-semibold mt-1">
                      {promoError}
                    </div>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Footer Subtotal & Action */}
          {!checkoutComplete && cart.length > 0 && !isCheckingOut && (
            <div className="p-5 bg-slate-950/90 border-t border-slate-800 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">{formatAUD(rawSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({discountPercent}%)</span>
                    <span>-{formatAUD(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-emerald-400">
                  <span>Insured Express AU Shipping</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                  <span>Estimated Total</span>
                  <span className="text-xl text-pink-400">{formatAUD(finalTotal)}</span>
                </div>
              </div>

              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-4 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                id="cart-checkout-btn"
              >
                <span>Proceed to Express Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-3 text-[10px] text-slate-500">
                <span>🇦🇺 Melbourne Handcrafted</span>
                <span>•</span>
                <span>🛡️ 2-Year Warranty</span>
                <span>•</span>
                <span>💳 Afterpay / Zip Available</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
