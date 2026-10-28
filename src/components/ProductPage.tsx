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
  const [showQA, setShowQA] = useState(false);
  const [question, setQuestion] = useState('');
  const [questions, setQuestions] = useState<Array<{id: string; question: string; answer?: string; date: string}>>([]);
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
  }, [productId]); // eslint-disable-line react-hooks/exhaustive-deps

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

  // Touch handlers for swipe gestures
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
    
    if (isLeftSwipe && activeImage < productImages.length - 1) {
      setActiveImage(activeImage + 1);
    }
    if (isRightSwipe && activeImage > 0) {
      setActiveImage(activeImage - 1);
    }
  };

  // Keyboard handler for zoom modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showZoom) {
        setShowZoom(false);
      }
      if (showZoom) {
        if (e.key === 'ArrowLeft' && activeImage > 0) {
          setActiveImage(activeImage - 1);
        }
        if (e.key === 'ArrowRight' && activeImage < productImages.length - 1) {
          setActiveImage(activeImage + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showZoom, activeImage, productImages.length]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Product Detail */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
            {/* Image Gallery */}
            <div className="relative">
              <div 
                className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl overflow-hidden mb-3 cursor-zoom-in"
                onClick={() => !imageError && setShowZoom(true)}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {imageError ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#E8C9A0] to-[#D4A574]">
                    <div className="text-center">
                      <div className="text-6xl mb-2">🚗</div>
                      <p className="text-sm text-[#6B5437] font-semibold">{product.name}</p>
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

              {/* Pincode Checker */}
              <PincodeChecker />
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

            {/* Installation Guide */}
            {product.installationGuide && (
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-serif flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#8B6F47]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Installation Guide
                </h3>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-3">{product.installationGuide}</p>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-1 text-blue-700 dark:text-blue-300">
                      <span>⏱</span> Takes ~10 minutes
                    </span>
                    <span className="flex items-center gap-1 text-green-700 dark:text-green-300">
                      <span>✓</span> Difficulty: Easy
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Compatible Cars */}
            {product.compatibleCars && product.compatibleCars.length > 0 && (
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-serif flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#8B6F47]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Fits These Cars
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.compatibleCars.map((car, index) => (
                    <span key={index} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-medium px-3 py-1.5 rounded-full">
                      {car}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Don't see your car? <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-[#8B6F47] hover:underline font-semibold">WhatsApp us</a> to confirm compatibility.
                </p>
              </div>
            )}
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

        {/* Q&A Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-serif">Questions & Answers</h2>
            <button
              onClick={() => setShowQA(!showQA)}
              className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Ask a Question
            </button>
          </div>

          {showQA && (
            <form onSubmit={(e) => {
              e.preventDefault();
              if (question.trim()) {
                setQuestions([...questions, {
                  id: `q-${Date.now()}`,
                  question: question.trim(),
                  date: new Date().toISOString()
                }]);
                setQuestion('');
                setShowQA(false);
              }
            }} className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <textarea
                placeholder="Type your question here..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47] resize-none"
              />
              <div className="flex gap-2 mt-2">
                <button
                  type="submit"
                  className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-6 py-2 rounded-full transition-colors"
                >
                  Submit Question
                </button>
                <button
                  type="button"
                  onClick={() => setShowQA(false)}
                  className="bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 text-sm font-semibold px-6 py-2 rounded-full transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {questions.length > 0 ? (
            <div className="space-y-4">
              {questions.map(q => (
                <div key={q.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-[#8B6F47] font-bold">Q:</span>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{q.question}</p>
                      <p className="text-xs text-gray-500 mt-1">{new Date(q.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {q.answer ? (
                    <div className="flex items-start gap-2 mt-2 ml-6">
                      <span className="text-green-600 font-bold">A:</span>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{q.answer}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 ml-6 mt-1">Answer pending - we'll respond within 24 hours</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No questions yet. Be the first to ask!</p>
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

      {/* Image Zoom Modal */}
      {showZoom && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowZoom(false)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            onClick={() => setShowZoom(false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {imageError ? (
            <div className="max-w-full max-h-full flex items-center justify-center bg-gradient-to-br from-[#E8C9A0] to-[#D4A574] rounded-2xl p-8">
              <div className="text-center">
                <div className="text-8xl mb-4">🚗</div>
                <p className="text-xl text-[#6B5437] font-semibold">{product.name}</p>
              </div>
            </div>
          ) : (
            <img 
              src={productImages[activeImage]} 
              alt={product.name} 
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
              onError={() => setImageError(true)}
            />
          )}
          {productImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setActiveImage(Math.max(0, activeImage - 1)); }}
                disabled={activeImage === 0}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors disabled:opacity-30"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="text-white text-sm self-center">{activeImage + 1}/{productImages.length}</span>
              <button
                onClick={(e) => { e.stopPropagation(); setActiveImage(Math.min(productImages.length - 1, activeImage + 1)); }}
                disabled={activeImage === productImages.length - 1}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors disabled:opacity-30"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductPage;
