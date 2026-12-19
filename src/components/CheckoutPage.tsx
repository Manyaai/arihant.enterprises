import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface CheckoutPageProps {
  navigate: (route: Route) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ navigate }) => {
  const { cart, cartTotal, placeOrder, showToast } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod' as 'cod' | 'upi',
    notes: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');

  const shipping = cartTotal > 2000 ? 0 : 99;
  const gst = Math.round(cartTotal * 0.18);
  const giftWrapFee = giftWrap ? 99 : 0;
  const total = cartTotal + shipping + gst + giftWrapFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">🛒</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Your cart is empty</p>
          <button onClick={() => navigate({ page: 'shop' })} className="text-[#8B6F47] font-semibold hover:underline">
            Start Shopping →
          </button>
        </div>
      </div>
    );
  }

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, '').replace(/^(\+91)/, ''))) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!formData.address.trim() || formData.address.trim().length < 5) {
      newErrors.address = 'Please enter your full address';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'PIN code is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Enter a valid 6-digit PIN code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const orderId = placeOrder({
      items: cart,
      customer: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        pincode: formData.pincode
      },
      subtotal: cartTotal,
      shipping,
      gst,
      total,
      paymentMethod: formData.paymentMethod,
      notes: formData.notes || undefined,
      giftWrap: giftWrap || undefined,
      giftMessage: giftMessage || undefined
    });
    
    navigate({ page: 'order-success', orderId });
  };

  const inputClass = (field: string) => 
    `w-full px-4 py-3 bg-white dark:bg-gray-800 border-2 rounded-xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none transition-all ${
      errors[field] 
        ? 'border-red-300 focus:border-red-400' 
        : 'border-gray-200 dark:border-gray-700 focus:border-[#8B6F47]'
    }`;

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  step >= s ? 'bg-[#8B6F47] text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-1 ${step > s ? 'bg-[#8B6F47]' : 'bg-gray-200 dark:bg-gray-700'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {step === 1 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white font-serif mb-4">Delivery Details</h2>
                  <div className="space-y-3">
                    <div>
                      <input type="text" placeholder="Full Name *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={inputClass('name')} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <input type="tel" placeholder="Phone Number *" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10)})} className={inputClass('phone')} />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <input type="email" placeholder="Email (optional)" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className={inputClass('email')} />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <input type="text" placeholder="Full Address *" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className={inputClass('address')} />
                      {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <input type="text" placeholder="City *" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className={inputClass('city')} />
                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <input type="text" placeholder="PIN Code *" value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6)})} className={inputClass('pincode')} />
                        {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                      </div>
                    </div>
                    <div>
                      <textarea placeholder="Order notes (optional)" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} rows={2} className="w-full px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47] resize-none" />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { if (validate()) setStep(2); }}
                    className="w-full bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg mt-4"
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Gift Wrap Option */}
              {step === 1 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 mt-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={giftWrap} 
                      onChange={(e) => setGiftWrap(e.target.checked)} 
                      className="mt-1 accent-[#8B6F47] w-5 h-5" 
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">🎁 Gift Wrapping</p>
                      <p className="text-xs text-gray-500 mt-1">Beautiful gift wrap with ribbon and card. Perfect for surprises!</p>
                      <p className="text-sm font-bold text-[#8B6F47] mt-2">+₹99</p>
                    </div>
                  </label>
                  {giftWrap && (
                    <textarea
                      placeholder="Gift message (optional)"
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      rows={2}
                      className="w-full mt-3 px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47] resize-none"
                    />
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white font-serif mb-4">Payment Method</h2>
                  <div className="space-y-2">
                    <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-[#8B6F47] bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                      <input type="radio" name="payment" checked={formData.paymentMethod === 'cod'} onChange={() => setFormData({...formData, paymentMethod: 'cod'})} className="accent-[#8B6F47]" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">💵 Cash on Delivery</p>
                        <p className="text-xs text-gray-500">Pay when you receive your order</p>
                      </div>
                    </label>
                    <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'upi' ? 'border-[#8B6F47] bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                      <input type="radio" name="payment" checked={formData.paymentMethod === 'upi'} onChange={() => setFormData({...formData, paymentMethod: 'upi'})} className="accent-[#8B6F47]" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">📱 UPI / Online Payment</p>
                        <p className="text-xs text-gray-500">We'll share payment link after confirmation</p>
                      </div>
                    </label>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button type="button" onClick={() => setStep(1)} className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 rounded-full transition-colors">
                      ← Back
                    </button>
                    <button type="button" onClick={() => setStep(3)} className="flex-1 bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg">
                      Review Order
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white font-serif mb-4">Review Your Order</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Delivery Address</h3>
                      <p className="text-sm text-gray-900 dark:text-white">{formData.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{formData.phone}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{formData.address}, {formData.city} - {formData.pincode}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Payment Method</h3>
                      <p className="text-sm text-gray-900 dark:text-white">{formData.paymentMethod === 'cod' ? '💵 Cash on Delivery' : '📱 UPI / Online Payment'}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={() => setStep(2)} className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 rounded-full transition-colors">
                      ← Back
                    </button>
                    <button type="submit" className="flex-1 bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg">
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white font-serif mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400 truncate mr-2">{item.product.name} × {item.quantity}</span>
                      <span className="text-gray-900 dark:text-white font-medium whitespace-nowrap">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                    <span className="text-gray-900 dark:text-white">₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">GST (18%)</span>
                    <span className="text-gray-900 dark:text-white">₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Delivery</span>
                    <span className={shipping === 0 ? 'text-green-600 font-semibold' : 'text-gray-900 dark:text-white'}>
                      {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    </span>
                  </div>
                  {giftWrap && (
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Gift Wrapping</span>
                      <span className="text-gray-900 dark:text-white">₹{giftWrapFee.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-[#8B6F47]">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
