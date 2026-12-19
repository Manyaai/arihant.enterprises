import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface AccountOrdersPageProps {
  navigate: (route: Route) => void;
}

const AccountOrdersPage: React.FC<AccountOrdersPageProps> = ({ navigate }) => {
  const { user, orders } = useStore();

  if (!user) {
    navigate({ page: 'account' });
    return null;
  }

  // Filter orders by phone number (more reliable than email since email is optional)
  const userOrders = orders.filter(o => 
    o.customer.phone === user.phone || 
    (o.customer.email && o.customer.email === user.email)
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">My Orders</h1>
            <p className="text-gray-600 dark:text-gray-400">{userOrders.length} order{userOrders.length !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={() => navigate({ page: 'account' })}
            className="text-[#8B6F47] hover:underline text-sm font-semibold"
          >
            ← Back to Account
          </button>
        </div>

        {userOrders.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
            <p className="text-5xl mb-3">📦</p>
            <p className="text-gray-600 dark:text-gray-400 font-medium">No orders yet</p>
            <button
              onClick={() => navigate({ page: 'shop' })}
              className="mt-4 text-[#8B6F47] font-semibold hover:underline"
            >
              Start Shopping →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {userOrders.map(order => (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-mono font-semibold text-gray-900 dark:text-white">#{order.id}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {order.status}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{order.items.reduce((s, i) => s + i.quantity, 0)} item{order.items.length !== 1 ? 's' : ''}</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">₹{order.total.toLocaleString('en-IN')}</p>
                  </div>
                  <button
                    onClick={() => navigate({ page: 'track' })}
                    className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
                  >
                    Track Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountOrdersPage;
