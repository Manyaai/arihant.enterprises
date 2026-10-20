import React, { useState, useEffect } from 'react';

const NewsletterPopup: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const hasSubscribed = localStorage.getItem('arihant_newsletter');
    const hasClosed = localStorage.getItem('arihant_newsletter_closed');
    
    if (!hasSubscribed && !hasClosed) {
      const timer = setTimeout(() => setVisible(true), 30000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    localStorage.setItem('arihant_newsletter', email);
    setSubmitted(true);
    
    setTimeout(() => {
      setVisible(false);
    }, 2000);
  };

  const handleClose = () => {
    setVisible(false);
    localStorage.setItem('arihant_newsletter_closed', 'true');
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={handleClose}>
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {submitted ? (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 text-3xl">✓</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white font-serif mb-2">You're In!</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Check your email for your ₹200 off coupon.</p>
          </div>
        ) : (
          <>
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              ✕
            </button>
            
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🎉</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white font-serif mb-1">Get ₹200 Off!</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Subscribe to our newsletter and get ₹200 off your first order.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47]"
              />
              <button
                type="submit"
                className="w-full bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-xl transition-all hover:scale-105 shadow-lg"
              >
                Get ₹200 Off
              </button>
            </form>

            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
              No spam, unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default NewsletterPopup;
