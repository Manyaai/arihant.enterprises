import React from 'react';
import { useStore } from '../store/StoreContext';
import { products } from '../data/products';
import { Route } from '../types';

interface WishlistPageProps {
  navigate: (route: Route) => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ navigate }) => {
  const { wishlist, removeFromWishlist, addToCart } = useStore();

  const wishlistProducts = wishlist
    .map(item => products.find(p => p.id === item.productId))
    .filter(Boolean) as typeof products;

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-3">💙</p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 font-serif">Your wishlist is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Save products you love for later</p>
          <button onClick={() => navigate({ page: 'shop' })} className="text-[#8B6F47] font-semibold hover:underline">
            Browse products →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif mb-2">My Wishlist</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wishlistProducts.map(product => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 flex gap-4">
              <div
                className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
                onClick={() => navigate({ page: 'product', id: product.id })}
              >
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-[#8B6F47] font-semibold uppercase tracking-widest">{product.brand}</p>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate font-serif">{product.name}</h3>
                <p className="text-lg font-bold text-[#8B6F47] mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => addToCart(product)}
                    className="text-xs bg-[#8B6F47] hover:bg-[#6B5437] text-white font-semibold px-3 py-1.5 rounded-full transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1.5 rounded-full border border-red-200 dark:border-red-800 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
