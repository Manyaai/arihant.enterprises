import React from 'react';
import { Route } from '../types';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import CarCompatibilityChecker from './CarCompatibilityChecker';

interface HomePageProps {
  navigate: (route: Route) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl animate-drift"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl animate-float"></div>
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-semibold text-blue-300">Since 2015 · Trusted by 10,000+ customers</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
              Quality car accessories, <span className="text-blue-400">built to last.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
              We work directly with brands like GFX, Accurex, and others 
              to bring you products that actually last. No cheap stuff, no overpriced imports.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => navigate({ page: 'shop' })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg transition-all hover:scale-105 shadow-lg shadow-blue-600/25"
              >
                Shop Now →
              </button>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-all border border-white/20"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white dark:bg-slate-800 py-10 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '✓', title: 'Quality Tested', desc: 'Every product verified' },
              { icon: '⚡', title: 'Fast Delivery', desc: '2-5 days across India' },
              { icon: '↩', title: 'Easy Returns', desc: '7 days, no questions' },
              { icon: '₹', title: 'COD Available', desc: 'Pay on delivery' }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-14 h-14 mx-auto mb-3 bg-blue-50 dark:bg-slate-700 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-blue-100 dark:group-hover:bg-slate-600 transition-all">{item.icon}</div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">{item.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Car Compatibility Checker */}
      <CarCompatibilityChecker navigate={navigate} />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-blue-600 dark:text-blue-400 font-bold text-sm uppercase tracking-wider mb-2">Bestsellers</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Featured Products</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onViewProduct={(id) => navigate({ page: 'product', id })}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigate({ page: 'shop' })}
            className="bg-slate-900 hover:bg-black text-white font-bold px-8 py-3 rounded-lg transition-all hover:scale-105 shadow-lg"
          >
            View All Products →
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-blue-600 dark:text-blue-400 font-bold text-sm uppercase tracking-wider mb-2">Why Us</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">The Arihant Difference</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">✓</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Quality Assured</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Every product is tested by us before we sell it. If it doesn't meet our standards, we don't stock it.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">💬</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Real Support</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Call us, WhatsApp us, email us — real humans who know our products will help you.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">↩️</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Hassle-Free Returns</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">7 days to return, no questions asked. We'll even pick it up from your doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-blue-200 font-bold text-sm uppercase tracking-wider mb-4">Customer Reviews</p>
          <blockquote className="text-xl sm:text-2xl font-medium text-white leading-relaxed mb-6">
            "Ordered the GFX mats for my Creta. Fit perfectly and quality is top notch. Delivery was quick too. Will order more stuff from here."
          </blockquote>
          <p className="text-blue-200 text-sm font-semibold">— Rahul S., Pune</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          Ready to upgrade your car?
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          Browse our collection of premium car accessories. Free delivery on orders above ₹2,000.
        </p>
        <button
          onClick={() => navigate({ page: 'shop' })}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-lg transition-all hover:scale-105 shadow-lg shadow-blue-600/25 text-lg"
        >
          Start Shopping →
        </button>
      </section>
    </div>
  );
};

export default HomePage;
