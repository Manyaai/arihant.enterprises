import React from 'react';
import { Route } from '../types';

interface NotFoundPageProps {
  navigate: (route: Route) => void;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-8xl font-bold text-[#8B6F47] font-serif mb-4">404</h1>
          <h2 className="text-2xl font-bold text-[#2C1810] dark:text-white font-serif mb-2">
            Page Not Found
          </h2>
          <p className="text-[#6B5437] dark:text-gray-400 mb-6">
            Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate({ page: 'home' })}
            className="w-full bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            Go to Home
          </button>
          <button
            onClick={() => navigate({ page: 'shop' })}
            className="w-full bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-[#2C1810] dark:text-white font-semibold py-3 rounded-full transition-colors border-2 border-[#E8C9A0] dark:border-gray-700"
          >
            Browse Products
          </button>
          <button
            onClick={() => navigate({ page: 'contact' })}
            className="w-full text-[#8B6F47] hover:text-[#6B5437] font-semibold py-3 transition-colors"
          >
            Contact Support
          </button>
        </div>

        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-[#E8C9A0] dark:border-gray-700">
          <h3 className="text-lg font-bold text-[#2C1810] dark:text-white font-serif mb-3">
            Popular Pages
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <button
              onClick={() => navigate({ page: 'shop' })}
              className="text-left text-[#8B6F47] hover:text-[#6B5437] transition-colors"
            >
              → Shop All Products
            </button>
            <button
              onClick={() => navigate({ page: 'about' })}
              className="text-left text-[#8B6F47] hover:text-[#6B5437] transition-colors"
            >
              → About Us
            </button>
            <button
              onClick={() => navigate({ page: 'contact' })}
              className="text-left text-[#8B6F47] hover:text-[#6B5437] transition-colors"
            >
              → Contact
            </button>
            <button
              onClick={() => navigate({ page: 'faq' })}
              className="text-left text-[#8B6F47] hover:text-[#6B5437] transition-colors"
            >
              → FAQ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
