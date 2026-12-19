import React, { useState, useEffect } from 'react';
import { useStore } from '../store/StoreContext';
import { products } from '../data/products';
import { Route } from '../types';
import ProductCard from './ProductCard';
import PincodeChecker from './PincodeChecker';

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
  const [showZoom, setShowZoom] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [imageError, setImageError] = useState(false);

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
    if (productId) addToRecentlyViewed(productId);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-slate-600 dark:text-slate-400 font-medium">Product not found</p>
          <button
            onClick={() => navigate({ page: 'shop' })}
            className="mt-4 text-blue-600 dark:text-blue-400 font-bold hover:underline"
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

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe && activeImage < productImages.length - 1) setActiveImage(activeImage + 1);
    if (isRightSwipe && activeImage > 0) setActiveImage(activeImage - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showZoom) setShowZoom(false);
      if (showZoom) {
        if (e.key === 'ArrowLeft' && activeImage > 0) setActiveImage(activeImage - 1);
        if (e.key === 'ArrowRight' && activeImage < productImages.length - 1) setActiveImage(activeImage + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showZoom, activeImage, productImages.length]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <button onClick={() => navigate({ page: 'home' })} className="hover:text-blue-600 dark:hover:text-blue-400">Home</button>
          <span>/</span>
          <button onClick={() => navigate({ page: 'shop' })} className="hover:text-blue-600 dark:hover:text-blue-400">Shop</button>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-medium truncate">{product.name}</span>
        </nav>

        {/* Product Detail */}
        <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
            {/* Image Gallery */}
            <div className="relative">
              <div 
                className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-xl overflow-hidden mb-3 cursor-zoom-in"
                onClick={() => !imageError && setShowZoom(true)}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {imageError ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-700 dark:to-slate-800">
                    <div className="text-center">
                      <div className="text-6xl mb-2">🚗</div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-semibold">{product.name}</p>
                    </div>
                  </div>
                ) : (
                  <img 
                    src={productImages[activeImage]} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                  />
                )}
              </div>
              {productImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {productImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activeImage === index ? 'border-blue-600' : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
              {product.tag && (
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
                  {product.tag}
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-slate-900 text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg">
                  -{discount}%
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider mb-2">{product.brand}</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? 'text-blue-500' : 'text-slate-200 dark:text-slate-600'}`}>★</span>
                  ))}
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-400">{product.rating} ({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-slate-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
                {discount > 0 && (
                  <p className="text-sm text-green-600 font-bold mt-1">You save ₹{(product.originalPrice! - product.price).toLocaleString('en-IN')}</p>
                )}
              </div>

              {/* Description */}
              <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">{product.description}</p>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">Color:</p>
                  <div className="flex gap-2">
                    {product.variants.map(variant => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant.id)}
                        className={`w-10 h-10 rounded-lg border-2 transition-all ${
                          selectedVariant === variant.id ? 'border-blue-600 scale-110' : 'border-slate-300 dark:border-slate-600'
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
                <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">Quantity:</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    −
                  </button>
                  <span className="text-lg font-bold text-slate-900 dark:text-white w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all hover:scale-[1.02] shadow-lg shadow-blue-600/25"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-slate-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-all hover:scale-[1.02] shadow-lg"
                >
                  Buy Now
                </button>
                <button
                  onClick={() => addToWishlist(product.id)}
                  className="w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-all flex-shrink-0"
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

              <p className="text-sm text-green-600 mt-4 font-bold">✓ In stock — ships in 1-2 days</p>

              {/* Pincode Checker */}
              <PincodeChecker />
            </div>
          </div>

          {/* Features & Specs */}
          <div className="border-t border-slate-200 dark:border-slate-700 p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5 font-bold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {product.specifications && (
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">Specifications</h3>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">{key}</span>
                        <span className="text-slate-900 dark:text-white font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {product.installationGuide && (
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">Installation Guide</h3>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-5 border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-3">{product.installationGuide}</p>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-1 text-blue-700 dark:text-blue-300 font-semibold">
                      <span>⏱</span> Takes ~10 minutes
                    </span>
                    <span className="flex items-center gap-1 text-green-700 dark:text-green-300 font-semibold">
                      <span>✓</span> Difficulty: Easy
                    </span>
                  </div>
                </div>
              </div>
            )}

            {product.compatibleCars && product.compatibleCars.length > 0 && (
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">Fits These Cars</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.compatibleCars.map((car, index) => (
                    <span key={index} className="bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg">
                      {car}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Don't see your car? <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-bold">WhatsApp us</a> to confirm compatibility.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Customer Reviews</h2>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors"
            >
              Write a Review
            </button>
          </div>

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={reviewData.name}
                  onChange={(e) => setReviewData({ ...reviewData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Rating:</span>
                  {[1,2,3,4,5].map(star => (
                    <button key={star} type="button" onClick={() => setReviewData({ ...reviewData, rating: star })} className={`text-xl ${star <= reviewData.rating ? 'text-blue-500' : 'text-slate-300'}`}>★</button>
                  ))}
                </div>
                <textarea
                  placeholder="Write your review..."
                  value={reviewData.comment}
                  onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 resize-none"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg transition-colors">
                  Submit Review
                </button>
              </div>
            </form>
          )}

          {reviews.length === 0 ? (
            <p className="text-center text-slate-500 dark:text-slate-400 py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="border-b border-slate-100 dark:border-slate-700 pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                        {review.customerName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{review.customerName}</p>
                        <p className="text-[10px] text-slate-500">{new Date(review.date).toLocaleDateString('en-IN')}</p>
                      </div>
                      {review.verified && (
                        <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-bold">Verified</span>
                      )}
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-xs ${i < review.rating ? 'text-blue-500' : 'text-slate-200 dark:text-slate-600'}`}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} onViewProduct={(id) => navigate({ page: 'product', id })} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Zoom Modal */}
      {showZoom && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setShowZoom(false)}>
          <button onClick={() => setShowZoom(false)} className="absolute top-4 right-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20">✕</button>
          <img src={productImages[activeImage]} alt={product.name} className="max-w-[90vw] max-h-[90vh] object-contain" />
        </div>
      )}
    </div>
  );
};

export default ProductPage;
