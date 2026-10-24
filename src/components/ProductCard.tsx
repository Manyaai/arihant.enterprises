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
    <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border-2 border-[#E8C9A0] dark:border-gray-700">
      {/* Image */}
      <div 
        className="relative h-56 bg-gradient-to-br from-[#F5EDE0] to-[#E8DCC8] overflow-hidden cursor-pointer"
        onClick={handleView}
      >
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-[#F5EDE0] animate-pulse" />
        )}
        {imageError ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#E8C9A0] to-[#D4A574]">
            <div className="text-center">
              <div className="text-4xl mb-2">🚗</div>
              <p className="text-xs text-[#6B5437] font-semibold">{product.name}</p>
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
          <div className="absolute top-3 left-3 bg-[#8B6F47] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg font-handwritten text-sm">
            {product.tag}
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-[#D4A574] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg transform rotate-3">
            {discount}% OFF
          </div>
        )}
        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); addToWishlist(product.id); }}
          className="absolute bottom-3 right-3 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-all border-2 border-[#E8C9A0] dark:border-gray-700"
          aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg 
            className={`w-5 h-5 ${isInWishlist(product.id) ? 'text-red-500 fill-red-500' : 'text-[#6B5437] dark:text-gray-400'}`} 
            fill={isInWishlist(product.id) ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-[10px] text-[#8B6F47] dark:text-[#E8C9A0] font-semibold uppercase tracking-widest mb-1.5">{product.brand}</p>
        <h3 
          className="text-base font-bold text-[#2C1810] dark:text-white mb-2 line-clamp-2 cursor-pointer hover:text-[#8B6F47] transition-colors leading-snug font-serif"
          onClick={handleView}
        >
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-[#8B6F47]' : 'text-gray-300'}`}>★</span>
            ))}
          </div>
          <span className="text-xs text-[#6B5437] dark:text-gray-400">({product.reviews})</span>
        </div>

        <div className="flex items-end justify-between pt-2 border-t border-[#E8C9A0] dark:border-gray-700">
          <div>
            <span className="text-2xl font-bold text-[#8B6F47]">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through ml-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all hover:scale-105 shadow-md"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
