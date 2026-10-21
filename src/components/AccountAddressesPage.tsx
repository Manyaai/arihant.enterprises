import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface AccountAddressesPageProps {
  navigate: (route: Route) => void;
}

const AccountAddressesPage: React.FC<AccountAddressesPageProps> = ({ navigate }) => {
  const { user, addAddress, removeAddress, setDefaultAddress, showToast } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', city: '', pincode: '', isDefault: false });

  if (!user) {
    navigate({ page: 'account' });
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(formData);
    setShowForm(false);
    setFormData({ name: '', phone: '', address: '', city: '', pincode: '', isDefault: false });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Saved Addresses</h1>
            <p className="text-gray-600 dark:text-gray-400">{user.addresses.length} address{user.addresses.length !== 1 ? 'es' : ''}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
            >
              {showForm ? 'Cancel' : '+ Add Address'}
            </button>
            <button
              onClick={() => navigate({ page: 'account' })}
              className="text-[#8B6F47] hover:underline text-sm font-semibold"
            >
              ← Back
            </button>
          </div>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">New Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm"
              />
              <textarea
                placeholder="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
                rows={2}
                className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm sm:col-span-2"
              />
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm"
              />
              <input
                type="text"
                placeholder="PIN Code"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                required
                className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm"
              />
            </div>
            <label className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="accent-[#8B6F47]"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Set as default address</span>
            </label>
            <button
              type="submit"
              className="w-full mt-4 bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-xl transition-colors"
            >
              Save Address
            </button>
          </form>
        )}

        {user.addresses.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
            <p className="text-5xl mb-3">📍</p>
            <p className="text-gray-600 dark:text-gray-400 font-medium">No saved addresses</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 text-[#8B6F47] font-semibold hover:underline"
            >
              Add your first address →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {user.addresses.map(addr => (
              <div key={addr.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {addr.isDefault && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">Default</span>
                    )}
                    <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">{addr.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{addr.phone}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{addr.address}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{addr.city} - {addr.pincode}</p>
                  </div>
                  <div className="flex gap-2">
                    {!addr.isDefault && (
                      <button
                        onClick={() => setDefaultAddress(addr.id)}
                        className="text-xs text-[#8B6F47] hover:underline font-semibold"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (window.confirm('Delete this address?')) {
                          removeAddress(addr.id);
                        }
                      }}
                      className="text-xs text-red-600 hover:underline font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountAddressesPage;
