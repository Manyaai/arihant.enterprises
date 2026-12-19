import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface AccountLoyaltyPageProps {
  navigate: (route: Route) => void;
}

const AccountLoyaltyPage: React.FC<AccountLoyaltyPageProps> = ({ navigate }) => {
  const { user, loyaltyTransactions, redeemLoyaltyPoints } = useStore();

  if (!user) {
    navigate({ page: 'account' });
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Loyalty Points</h1>
          <button
            onClick={() => navigate({ page: 'account' })}
            className="text-[#8B6F47] hover:underline text-sm font-semibold"
          >
            ← Back to Account
          </button>
        </div>

        <div className="bg-gradient-to-br from-[#8B6F47] to-[#6B5437] rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#E8C9A0] mb-2">Your Balance</p>
              <p className="text-5xl font-bold">{user.loyaltyPoints}</p>
              <p className="text-sm text-[#E8C9A0] mt-2">points</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#E8C9A0] mb-2">Worth</p>
              <p className="text-3xl font-bold">₹{Math.floor(user.loyaltyPoints / 10)}</p>
            </div>
          </div>
          {user.loyaltyPoints >= 500 && (
            <button
              onClick={() => {
                if (window.confirm(`Redeem 500 points for ₹50 discount?`)) {
                  redeemLoyaltyPoints(500);
                }
              }}
              className="mt-6 bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Redeem 500 Points for ₹50 Off
            </button>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">How to Earn Points</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎁</span>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Welcome Bonus</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">100 points on signup</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛒</span>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Purchase Rewards</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">1 point per ₹10 spent</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Referral Bonus</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">200 points per friend who signs up</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Transaction History</h2>
          {loyaltyTransactions.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">No transactions yet</p>
          ) : (
            <div className="space-y-3">
              {loyaltyTransactions.slice(0, 10).map(tx => (
                <div key={tx.id} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{tx.description}</p>
                    <p className="text-xs text-gray-500">{new Date(tx.date).toLocaleDateString('en-IN')}</p>
                  </div>
                  <span className={`text-sm font-bold ${tx.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.points > 0 ? '+' : ''}{tx.points}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountLoyaltyPage;
