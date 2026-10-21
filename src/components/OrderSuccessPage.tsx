import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface OrderSuccessPageProps {
  orderId: string;
  navigate: (route: Route) => void;
}

const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ orderId, navigate }) => {
  const { orders, showToast } = useStore();
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-gray-600 dark:text-gray-400">Order not found</p>
          <button onClick={() => navigate({ page: 'home' })} className="mt-4 text-[#8B6F47] font-semibold hover:underline">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const handleDownloadInvoice = () => {
    const invoiceData = {
      orderId: order.id,
      date: new Date(order.createdAt).toLocaleDateString('en-IN'),
      customer: order.customer,
      items: order.items.map(item => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        total: item.product.price * item.quantity
      })),
      subtotal: order.subtotal,
      gst: order.gst,
      shipping: order.shipping,
      total: order.total,
      paymentMethod: order.paymentMethod
    };
    
    const blob = new Blob([JSON.stringify(invoiceData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${order.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-serif mb-2">Order Placed!</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Thanks{order.customer.name ? `, ${order.customer.name.split(' ')[0]}` : ''}! We'll get this to you soon.
          </p>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Order ID</span>
              <span className="font-mono font-semibold text-gray-900 dark:text-white">#{order.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Items</span>
              <span className="text-gray-900 dark:text-white">{order.items.reduce((s, i) => s + i.quantity, 0)} products</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Payment</span>
              <span className="text-gray-900 dark:text-white">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online'}</span>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-600 pt-2 flex justify-between font-bold">
              <span className="text-gray-900 dark:text-white">Total</span>
              <span className="text-[#8B6F47]">₹{order.total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 mb-6">
            <p className="text-xs text-blue-800 dark:text-blue-200">
              📞 We'll call you on <strong>{order.customer.phone}</strong> to confirm your order.
              Expected delivery in 3-5 business days.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate({ page: 'track' })}
              className="w-full bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg"
            >
              Track Order
            </button>
            <button
              onClick={handleDownloadInvoice}
              className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 rounded-full transition-colors"
            >
              📄 Download Invoice
            </button>
            {(() => {
              const orderAge = Date.now() - new Date(order.createdAt).getTime();
              const canCancel = orderAge < 2 * 60 * 60 * 1000; // 2 hours in milliseconds
              
              if (!canCancel) return null;
              
              return (
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to cancel this order? Cancellation is only allowed within 2 hours of placing the order.')) {
                      const orders = JSON.parse(localStorage.getItem('arihant_orders') || '[]');
                      const updatedOrders = orders.map((o: any) => 
                        o.id === order.id ? { ...o, status: 'cancelled' } : o
                      );
                      localStorage.setItem('arihant_orders', JSON.stringify(updatedOrders));
                      showToast('Order cancelled successfully.');
                      navigate({ page: 'home' });
                    }
                  }}
                  className="w-full bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-700 dark:text-red-400 font-semibold py-3 rounded-full transition-colors border border-red-200 dark:border-red-800"
                >
                  Cancel Order
                </button>
              );
            })()}
            <button
              onClick={() => navigate({ page: 'shop' })}
              className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 rounded-full transition-colors"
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
