import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';
import { products } from '../data/products';
import ProductCard from './ProductCard';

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
    
    // Calculate the actual discount for the toast message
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
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🛒</p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 font-serif">Your cart is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Browse our products and add something nice!</p>
          <button
            onClick={() => navigate({ page: 'shop' })}
            className="bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold px-8 py-3 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#2C1810] dark:text-white font-serif mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 flex gap-4"
              >
                <div
                  className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
                  onClick={() => navigate({ page: 'product', id: item.product.id })}
                >
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#8B6F47] font-semibold uppercase tracking-widest">{item.product.brand}</p>
                  <h3 className="text-base sm:text-lg font-bold text-[#2C1810] dark:text-white font-serif mb-2">{item.product.name}</h3>
                  <p className="text-xl font-bold text-[#8B6F47] mb-3">₹{item.product.price.toLocaleString('en-IN')}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-30"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-gray-900 dark:text-white font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= 10}
                        className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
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
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white font-serif mb-4">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-4">
                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 p-3 rounded-xl border border-green-200 dark:border-green-800">
                    <div>
                      <p className="text-xs text-green-700 dark:text-green-300 font-semibold">🎉 {appliedPromo} applied</p>
                      <p className="text-xs text-green-600 dark:text-green-400">You saved ₹{promoDiscount.toLocaleString('en-IN')}</p>
                    </div>
                    <button
                      onClick={handleRemovePromo}
                      className="text-xs text-red-500 hover:text-red-700 font-semibold"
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
                        className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-xs text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47]"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="px-4 py-2 bg-gray-900 dark:bg-gray-600 text-white text-xs font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-500 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-xs text-red-500 mt-1">{promoError}</p>
                    )}
                    <p className="text-[10px] text-gray-400 mt-1">Try: WELCOME10, SAVE500, FIRST20</p>
                  </div>
                )}
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="text-gray-900 dark:text-white font-semibold">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">GST (18%)</span>
                  <span className="text-gray-900 dark:text-white font-semibold">₹{gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                  <span className={shipping === 0 ? 'text-green-600 font-semibold' : 'text-gray-900 dark:text-white font-semibold'}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Promo Discount</span>
                    <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                  <span className="text-lg font-bold text-[#8B6F47]">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={() => navigate({ page: 'checkout' })}
                className="w-full bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg mb-3"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate({ page: 'shop' })}
                className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 rounded-full transition-colors"
              >
                Continue Shopping
              </button>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
                🔒 Secure checkout · 7-day returns
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
