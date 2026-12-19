import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface OrderSuccessPageProps {
  orderId: string;
  navigate: (route: Route) => void;
}

const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ orderId, navigate }) => {
  const { orders } = useStore();
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-slate-600 dark:text-slate-400">Order not found</p>
          <button onClick={() => navigate({ page: 'home' })} className="mt-4 text-blue-600 dark:text-blue-400 font-bold hover:underline">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">Order Placed!</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Thanks{order.customer.name ? `, ${order.customer.name.split(' ')[0]}` : ''}! We'll get this to you soon.
          </p>

          <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-6 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Order ID</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">#{order.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Items</span>
              <span className="text-slate-900 dark:text-white">{order.items.reduce((s, i) => s + i.quantity, 0)} products</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Payment</span>
              <span className="text-slate-900 dark:text-white">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online'}</span>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-600 pt-2 flex justify-between font-bold">
              <span className="text-slate-900 dark:text-white">Total</span>
              <span className="text-blue-600 dark:text-blue-400">₹{order.total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
            <p className="text-xs text-blue-800 dark:text-blue-200">
              📞 We'll call you on <strong>{order.customer.phone}</strong> to confirm your order.
              Expected delivery in 3-5 business days.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate({ page: 'track' })}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all hover:scale-[1.02] shadow-lg shadow-blue-600/25"
            >
              Track Order
            </button>
            <button
              onClick={() => navigate({ page: 'shop' })}
              className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-bold py-3 rounded-lg transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
