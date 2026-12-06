import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface CartPageProps {
  navigate: (route: Route) => void;
}

const PROMO_CODES: Record<string, { discount: number; type: 'percentage' | 'fixed'; minOrder: number }> = {
  'WELCOME10': { discount: 10, type: 'percentage', minOrder: 1000 },
  'SAVE500': { discount: 500, type: 'fixed', minOrder: 3000 },
  'FIRST20': { discount: 20, type: 'percentage', minOrder: 2000 }
};

const CartPage: React.FC<CartPageProps> = ({ navigate }) => {
  const { cart, updateCartQuantity, removeFromCart, cartTotal, showToast } = useStore();
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const shipping = cartTotal > 2000 ? 0 : 99;
  const gst = Math.round(cartTotal * 0.18);
  
  const promoDiscount = appliedPromo ? (() => {
    const promo = PROMO_CODES[appliedPromo];
    if (!promo) return 0;
    if (promo.type === 'percentage') {
      return Math.round(cartTotal * promo.discount / 100);
    }
    return promo.discount;
  })() : 0;
  
  const total = cartTotal + shipping + gst - promoDiscount;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Please enter a promo code');
      return;
    }
    
    const promo = PROMO_CODES[code];
    if (!promo) {
      setPromoError('Invalid promo code');
      return;
    }
    
    if (cartTotal < promo.minOrder) {
      setPromoError(`Minimum order ₹${promo.minOrder.toLocaleString('en-IN')} required`);
      return;
    }
    
    const discountAmount = promo.type === 'percentage'
      ? Math.round(cartTotal * promo.discount / 100)
      : promo.discount;
    
    setAppliedPromo(code);
    setPromoError('');
    setPromoInput('');
    showToast(`Promo code applied! You saved ₹${discountAmount.toLocaleString('en-IN')}`);
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    showToast('Promo code removed');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🛒</p>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Your cart is empty</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Browse our products and add something nice!</p>
          <button
            onClick={() => navigate({ page: 'shop' })}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-all hover:scale-105 shadow-lg shadow-blue-600/25"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-6 flex gap-4"
              >
                <div
                  className="w-24 h-24 sm:w-32 sm:h-32 bg-slate-50 dark:bg-slate-700 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer"
                  onClick={() => navigate({ page: 'product', id: item.product.id })}
                >
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">{item.product.brand}</p>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{item.product.name}</h3>
                  <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400 mb-3">₹{item.product.price.toLocaleString('en-IN')}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors disabled:opacity-30"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-slate-900 dark:text-white font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= 10}
                        className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 sticky top-24">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-4">
                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
                    <div>
                      <p className="text-xs text-green-700 dark:text-green-300 font-bold">🎉 {appliedPromo} applied</p>
                      <p className="text-xs text-green-600 dark:text-green-400">You saved ₹{promoDiscount.toLocaleString('en-IN')}</p>
                    </div>
                    <button
                      onClick={handleRemovePromo}
                      className="text-xs text-red-500 hover:text-red-600 font-bold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => { setPromoInput(e.target.value.toUpperCase()); setPromoError(''); }}
                        placeholder="Promo code"
                        className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="px-4 py-2 bg-slate-900 dark:bg-slate-600 text-white text-xs font-bold rounded-lg hover:bg-black dark:hover:bg-slate-500 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-xs text-red-500 mt-1">{promoError}</p>
                    )}
                    <p className="text-[10px] text-slate-400 mt-1">Try: WELCOME10, SAVE500, FIRST20</p>
                  </div>
                )}
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
                  <span className="text-slate-900 dark:text-white font-semibold">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">GST (18%)</span>
                  <span className="text-slate-900 dark:text-white font-semibold">₹{gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-semibold' : 'text-slate-900 dark:text-white font-semibold'}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Promo Discount</span>
                    <span className="text-green-600 font-semibold">-₹{promoDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-base font-bold text-slate-900 dark:text-white">Total</span>
                  <span className="text-xl font-extrabold text-blue-600 dark:text-blue-400">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={() => navigate({ page: 'checkout' })}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all hover:scale-[1.02] shadow-lg shadow-blue-600/25"
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
