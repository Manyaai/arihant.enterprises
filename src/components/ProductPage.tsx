import React, { useState, useEffect } from 'react';
import { useStore } from '../store/StoreContext';
import { products } from '../data/products';
import { Route } from '../types';
import ProductCard from './ProductCard';

interface ProductPageProps {
  productId: number;
  navigate: (route: Route) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ productId, navigate }) => {
  const { addToCart, addToWishlist, isInWishlist, addToRecentlyViewed, getProductReviews, addReview, showToast } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({ name: '', rating: 5, comment: '' });
  const [activeImage, setActiveImage] = useState(0);

  const product = products.find(p => p.id === productId);
  const userReviews = getProductReviews(productId);
  const seedReviews = product?.seedReviews?.map((r, i) => ({
    id: `seed-${product.id}-${i}`,
    productId: product.id,
    customerName: r.name,
    rating: r.rating,
    comment: r.comment,
    date: r.date,
    helpful: 0,
    verified: r.verified
  })) || [];
  const reviews = [...userReviews, ...seedReviews];
  const relatedProducts = product?.relatedProducts 
    ? products.filter(p => product.relatedProducts!.includes(p.id))
    : [];

  const productImages = product?.images || [product?.image || ''];

  useEffect(() => {
    if (product) addToRecentlyViewed(product.id);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-gray-600 dark:text-gray-400 font-medium">Product not found</p>
          <button
            onClick={() => navigate({ page: 'shop' })}
            className="mt-4 text-[#8B6F47] font-semibold hover:underline"
          >
            ← Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    navigate({ page: 'cart' });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    navigate({ page: 'checkout' });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    addReview({
      productId: product.id,
      customerName: reviewData.name,
      rating: reviewData.rating,
      comment: reviewData.comment,
      verified: false
    });
    setShowReviewForm(false);
    setReviewData({ name: '', rating: 5, comment: '' });
    showToast('Review submitted! Thank you.');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Product Detail */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
            {/* Image Gallery */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl overflow-hidden mb-3">
                <img src={productImages[activeImage]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              {productImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {productImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activeImage === index ? 'border-[#8B6F47]' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
              {product.tag && (
                <div className="absolute top-4 left-4 bg-[#8B6F47] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  {product.tag}
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-[#D4A574] text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
                  {discount}% OFF
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <p className="text-xs text-[#8B6F47] font-semibold uppercase tracking-widest mb-2">{product.brand}</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#2C1810] dark:text-white mb-3 font-serif">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? 'text-[#8B6F47]' : 'text-gray-300'}`}>★</span>
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{product.rating} ({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-[#8B6F47]">₹{product.price.toLocaleString('en-IN')}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
                {discount > 0 && (
                  <p className="text-sm text-green-600 font-semibold mt-1">You save ₹{(product.originalPrice! - product.price).toLocaleString('en-IN')}</p>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{product.description}</p>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Color:</p>
                  <div className="flex gap-2">
                    {product.variants.map(variant => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant.id)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedVariant === variant.id ? 'border-[#8B6F47] scale-110' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: variant.color }}
                        title={variant.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Quantity:</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-black hover:bg-gray-800 text-white font-bold py-3 rounded-full transition-all hover:scale-105 shadow-lg"
                >
                  Buy Now
                </button>
                <button
                  onClick={() => addToWishlist(product.id)}
                  className="w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0"
                  style={{
                    backgroundColor: isInWishlist(product.id) ? '#fef2f2' : undefined,
                    borderColor: isInWishlist(product.id) ? '#ef4444' : undefined,
                    color: isInWishlist(product.id) ? '#ef4444' : undefined
                  }}
                >
                  <svg className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              {/* Stock */}
              <p className="text-sm text-green-600 mt-4 font-semibold">✓ In stock — ships in 1-2 days</p>
            </div>
          </div>

          {/* Features & Specs */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Features */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-serif">Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-green-600 mt-0.5 font-bold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              {product.specifications && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-serif">Specifications</h3>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">{key}</span>
                        <span className="text-gray-900 dark:text-white font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-serif">Customer Reviews</h2>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Write a Review
            </button>
          </div>

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={reviewData.name}
                  onChange={(e) => setReviewData({ ...reviewData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm"
                />
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300 mb-1 block">Rating:</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewData({ ...reviewData, rating: star })}
                        className={`text-2xl ${star <= reviewData.rating ? 'text-[#8B6F47]' : 'text-gray-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  placeholder="Your review..."
                  value={reviewData.comment}
                  onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm"
                />
                <button
                  type="submit"
                  className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-6 py-2 rounded-full transition-colors"
                >
                  Submit Review
                </button>
              </div>
            </form>
          )}

          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-sm ${i < review.rating ? 'text-[#8B6F47]' : 'text-gray-300'}`}>★</span>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{review.customerName}</span>
                    <span className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Verified</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No reviews yet. Be the first to review!</p>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-serif mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewProduct={(id) => navigate({ page: 'product', id })}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
