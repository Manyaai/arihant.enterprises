import React from 'react';
import { useStore } from '../store/StoreContext';
import { Route } from '../types';

interface AccountReferralPageProps {
  navigate: (route: Route) => void;
}

const AccountReferralPage: React.FC<AccountReferralPageProps> = ({ navigate }) => {
  const { user, showToast } = useStore();

  if (!user) {
    navigate({ page: 'account' });
    return null;
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    showToast('Referral code copied!');
  };

  const handleShare = () => {
    const message = `Join Arihant Enterprises and get amazing car accessories! Use my code ${user.referralCode} to get ₹200 off your first order. Shop now: https://arihantenterprises.in`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Join Arihant Enterprises',
        text: message,
        url: 'https://arihantenterprises.in'
      });
    } else {
      navigator.clipboard.writeText(message);
      showToast('Referral link copied!');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Refer & Earn</h1>
          <button
            onClick={() => navigate({ page: 'account' })}
            className="text-[#8B6F47] hover:underline text-sm font-semibold"
          >
            ← Back to Account
          </button>
        </div>

        <div className="bg-gradient-to-br from-[#8B6F47] to-[#6B5437] rounded-2xl p-8 text-white mb-8">
          <h2 className="text-2xl font-bold mb-4">Share & Earn ₹200 per Friend!</h2>
          <p className="text-[#E8C9A0] mb-6">
            Invite your friends to Arihant Enterprises. When they sign up using your code, you both get rewards!
          </p>
          
          <div className="bg-white/20 rounded-xl p-6 mb-6">
            <p className="text-sm text-[#E8C9A0] mb-2">Your Referral Code</p>
            <p className="text-3xl font-bold font-mono">{user.referralCode}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCopyCode}
              className="flex-1 bg-white/20 hover:bg-white/30 text-white font-semibold py-3 rounded-full transition-colors"
            >
              📋 Copy Code
            </button>
            <button
              onClick={handleShare}
              className="flex-1 bg-white text-[#8B6F47] font-bold py-3 rounded-full transition-colors hover:bg-[#E8C9A0]"
            >
              📤 Share
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#8B6F47] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Share Your Code</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Send your referral code to friends via WhatsApp, email, or social media</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#8B6F47] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Friend Signs Up</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Your friend creates an account using your referral code</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#8B6F47] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Both Get Rewards</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">You earn 200 loyalty points, your friend gets ₹200 off their first order</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Benefits</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F5EDE0] dark:bg-gray-700 rounded-xl p-4">
              <p className="text-2xl mb-2">💰</p>
              <p className="font-semibold text-gray-900 dark:text-white">Earn Points</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">200 loyalty points per referral</p>
            </div>
            <div className="bg-[#F5EDE0] dark:bg-gray-700 rounded-xl p-4">
              <p className="text-2xl mb-2">🎁</p>
              <p className="font-semibold text-gray-900 dark:text-white">Friend Gets Discount</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">₹200 off first order</p>
            </div>
            <div className="bg-[#F5EDE0] dark:bg-gray-700 rounded-xl p-4">
              <p className="text-2xl mb-2">♾️</p>
              <p className="font-semibold text-gray-900 dark:text-white">Unlimited Referrals</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Refer as many friends as you want</p>
            </div>
            <div className="bg-[#F5EDE0] dark:bg-gray-700 rounded-xl p-4">
              <p className="text-2xl mb-2">⭐</p>
              <p className="font-semibold text-gray-900 dark:text-white">Redeem Anytime</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Use points for discounts on orders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountReferralPage;
