import React, { useState } from 'react';

const PincodeChecker: React.FC = () => {
  const [pincode, setPincode] = useState('');
  const [result, setResult] = useState<{ deliveryDate: string; isMetro: boolean } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const metroPrefixes = ['11', '40', '41', '42', '43', '56', '57', '60', '61', '62', '63', '64', '70', '71', '72', '73', '74', '12', '13', '14', '20', '21', '22', '23', '24', '30', '31', '32', '33', '34'];

  const checkDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!/^\d{6}$/.test(pincode)) {
      setError('Please enter a valid 6-digit pincode');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const prefix = pincode.slice(0, 2);
      const isMetro = metroPrefixes.includes(prefix);
      const days = isMetro ? 2 : 4;
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + days);
      const formatted = deliveryDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      setResult({ deliveryDate: formatted, isMetro });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 mt-4">
      <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Check Delivery
      </h4>

      <form onSubmit={checkDelivery} className="flex gap-2">
        <input
          type="text"
          value={pincode}
          onChange={(e) => { setPincode(e.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); setResult(null); }}
          placeholder="Enter PIN code"
          maxLength={6}
          className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          type="submit"
          disabled={loading || pincode.length !== 6}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Checking
            </span>
          ) : 'Check'}
        </button>
      </form>

      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

      {result && (
        <div className="mt-3 space-y-1.5 animate-slide-up">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-green-600">✓</span>
            <span className="text-slate-700 dark:text-slate-300">
              Delivery by <strong>{result.deliveryDate}</strong>
            </span>
          </div>
          {result.isMetro && (
            <>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-600">✓</span>
                <span className="text-slate-700 dark:text-slate-300">COD available</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-blue-600">⚡</span>
                <span className="text-slate-700 dark:text-slate-300">Express delivery available</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PincodeChecker;
