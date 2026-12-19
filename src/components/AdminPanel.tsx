import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface AdminPanelProps {
  navigate: (route: Route) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ navigate }) => {
  const { orders, updateOrderStatus } = useStore();
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      setAuthenticated(true);
    } else {
      alert('Incorrect PIN');
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center px-4">
        <div className="max-w-sm w-full">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#8B6F47]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-serif">Admin Access</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Enter PIN to continue</p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN"
                maxLength={4}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-center text-2xl tracking-widest text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47]"
                autoFocus
              />
              <button
                type="submit"
                className="w-full bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-xl transition-all"
              >
                Unlock
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => navigate({ page: 'home' })}
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                ← Back to Shop
              </button>
            </div>

            <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-blue-800 dark:text-blue-200 text-center">
                Demo PIN: <strong>1234</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'confirmed' || o.status === 'processing').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

  const exportData = (format: 'json' | 'csv') => {
    if (format === 'json') {
      const data = JSON.stringify(orders, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orders-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
    } else {
      const headers = 'Order ID,Date,Customer,Phone,City,Total,Status\n';
      const rows = orders.map(o => 
        `"${o.id}","${new Date(o.createdAt).toLocaleDateString()}","${o.customer.name}","${o.customer.phone}","${o.customer.city}",${o.total},"${o.status}"`
      ).join('\n');
      const blob = new Blob([headers + rows], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orders-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
    }
  };

  const clearAllData = () => {
    if (window.confirm('This will delete ALL orders and cart data. Are you sure?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">Order Dashboard</h1>
            <p className="text-xs text-gray-500">Arihant Enterprises · Admin Panel</p>
          </div>
          <button
            onClick={() => navigate({ page: 'home' })}
            className="text-sm text-gray-500 hover:text-gray-800 dark:hover:text-white"
          >
            ← Back to Shop
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 mb-1">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 mb-1">Revenue</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{totalRevenue.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 mb-1">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 mb-1">Delivered</p>
            <p className="text-2xl font-bold text-green-600">{deliveredOrders}</p>
          </div>
        </div>

        {/* Export & Clear */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-6">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">Export & Manage Data</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => exportData('json')}
              disabled={orders.length === 0}
              className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              📄 Export as JSON
            </button>
            <button
              onClick={() => exportData('csv')}
              disabled={orders.length === 0}
              className="text-xs bg-green-50 hover:bg-green-100 text-green-700 px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              📊 Export as CSV
            </button>
            <button
              onClick={clearAllData}
              className="text-xs bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded-lg transition-colors ml-auto"
            >
              🗑️ Clear All Data
            </button>
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-gray-600 dark:text-gray-400 font-medium text-sm">No orders yet</p>
            <p className="text-gray-400 text-xs mt-1">Orders will appear here once customers place them</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors cursor-pointer"
                onClick={() => setSelectedOrder(order)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-mono font-semibold text-gray-900 dark:text-white">#{order.id}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{order.customer.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      📞 {order.customer.phone} · 📍 {order.customer.city}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">₹{order.total.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} items · {order.paymentMethod === 'cod' ? 'COD' : 'Online'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-800 rounded-t-2xl z-10">
              <div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Order #{selectedOrder.id}</h3>
                <p className="text-xs text-gray-500">{new Date(selectedOrder.createdAt).toLocaleString()}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-500 text-sm hover:bg-gray-200 dark:hover:bg-gray-600">✕</button>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Customer Info */}
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Customer</h4>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-sm space-y-1">
                  <p className="font-medium text-gray-800 dark:text-white">{selectedOrder.customer.name}</p>
                  <p className="text-gray-600 dark:text-gray-400">📞 {selectedOrder.customer.phone}</p>
                  {selectedOrder.customer.email && <p className="text-gray-600 dark:text-gray-400">✉️ {selectedOrder.customer.email}</p>}
                  <p className="text-gray-600 dark:text-gray-400">📍 {selectedOrder.customer.address}, {selectedOrder.customer.city} - {selectedOrder.customer.pincode}</p>
                </div>
              </div>

              {/* Items */}
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map(item => (
                    <div key={item.product.id} className="flex items-center justify-between text-sm bg-gray-50 dark:bg-gray-700 rounded-lg p-2.5">
                      <div className="flex items-center gap-2">
                        <img src={item.product.image} alt={item.product.name} className="w-8 h-8 rounded object-cover" />
                        <div>
                          <p className="text-gray-800 dark:text-white font-medium text-xs">{item.product.name}</p>
                          <p className="text-gray-400 text-[10px]">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-gray-800 dark:text-white font-medium text-xs">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-800 dark:text-white">₹{selectedOrder.subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">GST</span>
                  <span className="text-gray-800 dark:text-white">₹{selectedOrder.gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery</span>
                  <span className={selectedOrder.shipping === 0 ? 'text-green-600' : 'text-gray-800 dark:text-white'}>
                    {selectedOrder.shipping === 0 ? 'FREE' : `₹${selectedOrder.shipping}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold pt-1 border-t border-gray-200 dark:border-gray-600">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-[#8B6F47]">₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Payment */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Payment</span>
                <span className="font-medium text-gray-800 dark:text-white">
                  {selectedOrder.paymentMethod === 'cod' ? '💵 Cash on Delivery' : '📱 UPI / Online'}
                </span>
              </div>

              {/* Update Status */}
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Update Status</h4>
                <div className="flex flex-wrap gap-2">
                  {(['confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map(status => (
                    <button
                      key={status}
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, status);
                        setSelectedOrder({ ...selectedOrder, status });
                      }}
                      className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-colors ${
                        selectedOrder.status === status
                          ? 'bg-[#8B6F47] text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
