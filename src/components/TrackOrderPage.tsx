import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface TrackOrderPageProps {
  navigate: (route: Route) => void;
}

const TrackOrderPage: React.FC<TrackOrderPageProps> = ({ navigate }) => {
  const { orders } = useStore();
  const [searchId, setSearchId] = useState('');
  const [foundOrder, setFoundOrder] = useState<typeof orders[0] | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchId.trim().toUpperCase().replace(/^#/, '');
    const order = orders.find(o => o.id === query);
    if (order) {
      setFoundOrder(order);
      setNotFound(false);
    } else {
      setFoundOrder(null);
      setNotFound(true);
    }
  };

  const statusSteps = ['confirmed', 'processing', 'shipped', 'delivered'];
  
  const getStatusIndex = (status: string) => {
    if (status === 'cancelled') return -1;
    return statusSteps.indexOf(status);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + 
      ' at ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">Track Your Order</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">Enter your order ID to check the status</p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. AELX8K2M"
              value={searchId}
              onChange={e => { setSearchId(e.target.value); setNotFound(false); setFoundOrder(null); }}
              className="flex-1 px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-sm font-bold transition-colors"
            >
              Track
            </button>
          </div>
          {notFound && (
            <p className="text-red-500 text-xs mt-2">
              No order found with that ID. Check the ID and try again.
            </p>
          )}
        </form>

        {/* Recent Orders */}
        {!foundOrder && !notFound && orders.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">Your Recent Orders</h3>
            <div className="space-y-2">
              {orders.slice(0, 5).map(order => (
                <button
                  key={order.id}
                  onClick={() => { setSearchId(order.id); setFoundOrder(order); }}
                  className="w-full text-left bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-mono font-bold text-slate-900 dark:text-white">#{order.id}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{formatDate(order.createdAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">₹{order.total.toLocaleString('en-IN')}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {!foundOrder && !notFound && orders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-3xl mb-3">📦</p>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">No orders yet</p>
            <p className="text-slate-400 text-xs mt-1">Place an order and track it here</p>
          </div>
        )}

        {/* Order Details */}
        {foundOrder && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-mono font-bold text-slate-900 dark:text-white">#{foundOrder.id}</p>
                <p className="text-xs text-slate-500">{formatDate(foundOrder.createdAt)}</p>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                foundOrder.status === 'delivered' ? 'bg-green-100 text-green-700' :
                foundOrder.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {foundOrder.status.charAt(0).toUpperCase() + foundOrder.status.slice(1)}
              </span>
            </div>

            {/* Progress */}
            {foundOrder.status !== 'cancelled' && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  {statusSteps.map((step, i) => {
                    const currentIdx = getStatusIndex(foundOrder.status);
                    const isComplete = i <= currentIdx;
                    return (
                      <React.Fragment key={step}>
                        <div className="flex flex-col items-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isComplete ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                          }`}>
                            {isComplete ? '✓' : i + 1}
                          </div>
                          <span className="text-[9px] text-slate-500 mt-1 hidden sm:block capitalize">{step}</span>
                        </div>
                        {i < statusSteps.length - 1 && (
                          <div className={`flex-1 h-0.5 mx-1 ${i < currentIdx ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Items */}
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Items</h4>
              <div className="space-y-2">
                {foundOrder.items.map(item => (
                  <div key={item.product.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <img src={item.product.image} alt={item.product.name} className="w-8 h-8 rounded object-cover" />
                      <span className="text-slate-700 dark:text-slate-300 text-xs">{item.product.name} × {item.quantity}</span>
                    </div>
                    <span className="text-slate-900 dark:text-white text-xs font-medium">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-sm mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <span>Total</span>
                <span className="text-blue-600 dark:text-blue-400">₹{foundOrder.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Delivering to</h4>
              <p className="text-sm text-slate-700 dark:text-slate-300">{foundOrder.customer.name}</p>
              <p className="text-xs text-slate-500">{foundOrder.customer.address}, {foundOrder.customer.city} - {foundOrder.customer.pincode}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrderPage;
