import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../store/StoreContext';

interface ProductCardProps {
  product: Product;
  onViewProduct?: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewProduct }) => {
  const { addToCart, addToWishlist, isInWishlist } = useStore();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleView = () => {
    if (onViewProduct) onViewProduct(product.id);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700">
      {/* Image */}
      <div 
        className="relative h-52 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 overflow-hidden cursor-pointer"
        onClick={handleView}
      >
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-slate-100 dark:bg-slate-700 animate-pulse" />
        )}
        {imageError ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-700 dark:to-slate-800">
            <div className="text-center">
              <div className="text-4xl mb-2">🚗</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">{product.name}</p>
            </div>
          </div>
        ) : (
          <img 
            src={product.image} 
            alt={product.name}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={handleImageError}
            loading="lazy"
          />
        )}
        {product.tag && (
          <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm uppercase tracking-wide">
            {product.tag}
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">
            -{discount}%
          </div>
        )}
        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); addToWishlist(product.id); }}
          className="absolute bottom-3 right-3 w-9 h-9 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shadow-md hover:scale-110 transition-all border border-slate-200 dark:border-slate-700"
          aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg 
            className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-red-500' : 'text-slate-400'}`} 
            fill={isInWishlist(product.id) ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider mb-1">{product.brand}</p>
        <h3 
          className="text-sm font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors leading-snug"
          onClick={handleView}
        >
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-blue-500' : 'text-slate-200 dark:text-slate-600'}`}>★</span>
            ))}
          </div>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">({product.reviews})</span>
        </div>

        <div className="flex items-end justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
          <div>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through ml-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-3 py-2 rounded-lg transition-all hover:scale-105 shadow-sm"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
