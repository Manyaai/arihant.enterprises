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
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-3">💙</p>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Your wishlist is empty</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Save products you love for later</p>
          <button onClick={() => navigate({ page: 'shop' })} className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
            Browse products →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">My Wishlist</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wishlistProducts.map(product => (
            <div key={product.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex gap-4">
              <div
                className="w-20 h-20 bg-slate-50 dark:bg-slate-700 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer"
                onClick={() => navigate({ page: 'product', id: product.id })}
              >
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">{product.brand}</p>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{product.name}</h3>
                <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400 mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => addToCart(product)}
                    className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="text-xs text-red-500 hover:text-red-600 font-bold px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-800 transition-colors"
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
