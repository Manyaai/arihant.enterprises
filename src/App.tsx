import React, { useState, useMemo } from 'react';
import { StoreProvider, useStore } from './store/StoreContext';
import { Product, Route, Category } from './types';
import { products, categories } from './data/products';

// Router Hook
const useRouter = () => {
  const [route, setRoute] = useState<Route>(() => {
    const hash = window.location.hash.slice(1) || 'home';
    const parts = hash.split('/');
    switch (parts[0]) {
      case 'shop': return { page: 'shop', category: parts[1] };
      case 'product': return { page: 'product', id: parseInt(parts[1]) || 1 };
      case 'cart': return { page: 'cart' };
      case 'checkout': return { page: 'checkout' };
      case 'order-success': return { page: 'order-success', orderId: parts[1] || '' };
      case 'track': return { page: 'track' };
      case 'wishlist': return { page: 'wishlist' };
      case 'about': return { page: 'about' };
      case 'contact': return { page: 'contact' };
      case 'faq': return { page: 'faq' };
      case 'admin': return { page: 'admin' };
      default: return { page: 'home' };
    }
  });

  const navigate = (newRoute: Route) => {
    let hash = '#home';
    switch (newRoute.page) {
      case 'shop': hash = newRoute.category ? `#shop/${newRoute.category}` : '#shop'; break;
      case 'product': hash = `#product/${newRoute.id}`; break;
      case 'cart': hash = '#cart'; break;
      case 'checkout': hash = '#checkout'; break;
      case 'order-success': hash = `#order-success/${newRoute.orderId}`; break;
      case 'track': hash = '#track'; break;
      case 'wishlist': hash = '#wishlist'; break;
      case 'about': hash = '#about'; break;
      case 'contact': hash = '#contact'; break;
      case 'faq': hash = '#faq'; break;
      case 'admin': hash = '#admin'; break;
    }
    window.location.hash = hash;
    setRoute(newRoute);
    window.scrollTo(0, 0);
  };

  return { route, navigate };
};

// Product Card Component
const ProductCard: React.FC<{ product: Product; onView: (id: number) => void }> = ({ product, onView }) => {
  const { addToCart, addToWishlist, isInWishlist } = useStore();
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border-2 border-[#E8C9A0]">
      <div className="relative h-64 bg-gradient-to-br from-[#F5EDE0] to-[#E8DCC8] overflow-hidden cursor-pointer" onClick={() => onView(product.id)}>
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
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
        <button
          onClick={(e) => { e.stopPropagation(); addToWishlist(product.id); }}
          className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-all border-2 border-[#E8C9A0]"
        >
          <svg className={`w-5 h-5 ${isInWishlist(product.id) ? 'text-red-500 fill-red-500' : 'text-[#6B5437]'}`} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div className="p-5">
        <p className="text-[10px] text-[#8B6F47] font-semibold uppercase tracking-widest mb-1">{product.brand}</p>
        <h3 className="text-base font-bold text-[#2C1810] mb-2 line-clamp-2 cursor-pointer hover:text-[#8B6F47] transition-colors leading-snug font-serif" onClick={() => onView(product.id)}>
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-[#8B6F47]' : 'text-gray-300'}`}>★</span>
            ))}
          </div>
          <span className="text-xs text-[#6B5437]">({product.reviews})</span>
        </div>
        <div className="flex items-end justify-between pt-2 border-t border-[#E8C9A0]">
          <div>
            <span className="text-2xl font-bold text-[#8B6F47]">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && <span className="text-xs text-gray-400 line-through ml-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>}
          </div>
          <button onClick={() => addToCart(product)} className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all hover:scale-105 shadow-md">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// Home Page
const HomePage: React.FC<{ navigate: (route: Route) => void }> = ({ navigate }) => {
  const bestsellers = products.filter(p => p.tag === 'Bestseller').slice(0, 4);
  const newArrivals = products.filter(p => p.tag === 'New Arrival' || p.id > 15).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#8B6F47] via-[#6B5437] to-[#4A3826] text-white">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=1600&h=900&fit=crop" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-32">
          <div className="max-w-2xl">
            <p className="font-handwritten text-3xl sm:text-4xl text-[#E8C9A0] mb-3 transform -rotate-2">Since 2015</p>
            <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
              Started in a small shop.<br />
              <span className="text-[#E8C9A0] italic">Now trusted by 10,000+</span><br />
              car lovers across India.
            </h1>
            <p className="text-lg sm:text-xl text-[#F5EDE0] mb-8 leading-relaxed">
              We test every product before we sell it. If it doesn't meet our standards, we don't stock it. Simple as that.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate({ page: 'shop' })} className="bg-[#E8C9A0] hover:bg-[#D4A574] text-[#2C1810] font-bold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-xl">
                Explore Collection
              </button>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full transition-all border-2 border-white/30">
                Chat with Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-b-4 border-[#E8C9A0]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '✓', title: 'Quality Tested', desc: 'Every product verified' },
              { icon: '⚡', title: 'Fast Delivery', desc: '2-5 days across India' },
              { icon: '↩', title: 'Easy Returns', desc: '7 days, no questions' },
              { icon: '₹', title: 'COD Available', desc: 'Pay on delivery' }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-3 bg-[#F5EDE0] rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">{item.icon}</div>
                <p className="font-bold text-[#2C1810]">{item.title}</p>
                <p className="text-sm text-[#6B5437]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="font-handwritten text-3xl text-[#8B6F47] mb-2">Our Collection</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2C1810]">Products We're Proud Of</h2>
          <div className="w-24 h-1 bg-[#8B6F47] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          <div className="lg:col-span-2 lg:row-span-2">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group h-full">
              <div className="relative h-96 overflow-hidden">
                <img src={bestsellers[0]?.image} alt={bestsellers[0]?.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-[#8B6F47] text-white px-4 py-2 rounded-full font-handwritten text-xl transform -rotate-3">Staff Pick! ⭐</div>
              </div>
              <div className="p-6">
                <p className="text-sm text-[#8B6F47] font-semibold uppercase tracking-wider mb-2">{bestsellers[0]?.brand}</p>
                <h3 className="text-2xl font-bold text-[#2C1810] mb-3">{bestsellers[0]?.name}</h3>
                <p className="text-[#6B5437] mb-4">{bestsellers[0]?.description.slice(0, 100)}...</p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#8B6F47]">₹{bestsellers[0]?.price.toLocaleString('en-IN')}</span>
                  <button onClick={() => navigate({ page: 'product', id: bestsellers[0]?.id })} className="bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
          {bestsellers.slice(1, 3).map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
              <div className="relative h-48 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#8B6F47] font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
                <h3 className="text-lg font-bold text-[#2C1810] mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-[#8B6F47]">₹{product.price.toLocaleString('en-IN')}</span>
                  <button onClick={() => navigate({ page: 'product', id: product.id })} className="text-[#8B6F47] hover:text-[#6B5437] font-semibold text-sm">View →</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Arrivals */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-handwritten text-2xl text-[#8B6F47] mb-1">Just Arrived</p>
              <h3 className="text-3xl font-bold text-[#2C1810]">New in Store</h3>
            </div>
            <button onClick={() => navigate({ page: 'shop' })} className="text-[#8B6F47] hover:text-[#6B5437] font-semibold">View All →</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map(product => <ProductCard key={product.id} product={product} onView={(id) => navigate({ page: 'product', id })} />)}
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-handwritten text-3xl text-[#8B6F47] mb-2">Behind the Scenes</p>
              <h2 className="text-4xl font-bold text-[#2C1810] mb-6">How We Choose What to Sell</h2>
              <div className="space-y-4 text-[#6B5437] leading-relaxed">
                <p>Every product on our website goes through rigorous testing. We don't just buy from suppliers and list them. We actually use them in our own cars first.</p>
                <p>If a car mat doesn't survive our monsoon test, we don't sell it. If a steering cover feels cheap after a week, it doesn't make the cut.</p>
                <p className="font-handwritten text-2xl text-[#8B6F47] transform -rotate-1">"If we wouldn't put it in our own cars, we don't sell it." — Arihant</p>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=800&h=800&fit=crop" alt="Our Shop" className="rounded-2xl shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-500" />
              <div className="absolute -top-4 -right-4 bg-[#E8C9A0] text-[#2C1810] px-4 py-2 rounded-lg font-handwritten text-xl transform rotate-6 shadow-lg">Quality first! ✨</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#8B6F47] to-[#6B5437] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="font-handwritten text-3xl text-[#E8C9A0] mb-4">Ready to upgrade your car?</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Join 10,000+ happy car owners</h2>
          <p className="text-xl text-[#F5EDE0] mb-8">Free delivery on orders above ₹2,000. 7-day easy returns. COD available.</p>
          <button onClick={() => navigate({ page: 'shop' })} className="bg-[#E8C9A0] hover:bg-[#D4A574] text-[#2C1810] font-bold px-10 py-4 rounded-full transition-all hover:scale-105 shadow-xl text-lg">
            Start Shopping Now
          </button>
        </div>
      </section>
    </div>
  );
};

// Main App Component
const AppContent: React.FC = () => {
  const { route, navigate } = useRouter();
  const { darkMode } = useStore();

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-[#FAF7F2]'}`}>
      {route.page === 'home' && <HomePage navigate={navigate} />}
      {route.page === 'shop' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810] mb-8">Shop All Products</h1><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{products.map(p => <ProductCard key={p.id} product={p} onView={(id) => navigate({ page: 'product', id })} />)}</div></div>}
      {route.page === 'product' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810]">Product Details</h1><p className="text-[#6B5437] mt-4">Product ID: {route.id}</p></div>}
      {route.page === 'cart' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810]">Shopping Cart</h1></div>}
      {route.page === 'checkout' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810]">Checkout</h1></div>}
      {route.page === 'about' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810]">About Us</h1></div>}
      {route.page === 'contact' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810]">Contact</h1></div>}
      {route.page === 'faq' && <div className="max-w-6xl mx-auto px-4 py-8"><h1 className="text-4xl font-bold text-[#2C1810]">FAQ</h1></div>}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;
