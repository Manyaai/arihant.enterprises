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
      <section className="relative bg-gradient-to-br from-[#8B6F47] via-[#6B5437] to-[#4A3826] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://image.qwenlm.ai/generated-images/04d236f2-dd93-42e5-99fb-f537bd00db14/_result.png" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#E8C9A0] rounded-full blur-3xl animate-drift"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4A574] rounded-full blur-3xl animate-float"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-32">
          <div className="max-w-2xl">
            <p className="font-handwritten text-3xl sm:text-4xl text-[#E8C9A0] mb-3 transform -rotate-2">
              Since 2015
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight font-serif">
              Quality car accessories, <span className="text-[#E8C9A0] italic">handpicked</span> for you.
            </h1>
            <p className="text-lg sm:text-xl text-[#F5EDE0] mb-8 leading-relaxed">
              We've been in this business since 2015. We work directly with brands like GFX, Accurex, and others 
              to bring you products that actually last.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => navigate({ page: 'shop' })}
                className="bg-[#E8C9A0] hover:bg-[#D4A574] text-[#2C1810] font-bold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-xl"
              >
                Shop Now
              </button>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full transition-all border-2 border-white/30"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white dark:bg-gray-800 py-12 border-b-4 border-[#E8C9A0]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '✓', title: 'Quality Tested', desc: 'Every product verified' },
              { icon: '⚡', title: 'Fast Delivery', desc: '2-5 days across India' },
              { icon: '↩', title: 'Easy Returns', desc: '7 days, no questions' },
              { icon: '₹', title: 'COD Available', desc: 'Pay on delivery' }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-3 bg-[#F5EDE0] dark:bg-gray-700 rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">{item.icon}</div>
                <p className="font-bold text-[#2C1810] dark:text-white">{item.title}</p>
                <p className="text-sm text-[#6B5437] dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Car Compatibility Checker */}
      <CarCompatibilityChecker navigate={navigate} />

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="font-handwritten text-3xl text-[#8B6F47] mb-2">Our Bestsellers</p>
          <h2 className="text-4xl font-bold text-[#2C1810] dark:text-white font-serif">Featured Products</h2>
          <div className="w-24 h-1 bg-[#8B6F47] mx-auto mt-4 rounded-full"></div>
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
            className="bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold px-8 py-3 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            View All Products →
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="font-handwritten text-3xl text-[#8B6F47] mb-2">Why Choose Us</p>
            <h2 className="text-4xl font-bold text-[#2C1810] dark:text-white font-serif">The Arihant Difference</h2>
            <div className="w-24 h-1 bg-[#8B6F47] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8C9A0] dark:bg-gray-700 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✓</div>
              <h3 className="text-xl font-bold text-[#2C1810] dark:text-white mb-2">Quality Assured</h3>
              <p className="text-[#6B5437] dark:text-gray-400">Every product is tested by us before we sell it. If it doesn't meet our standards, we don't stock it.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8C9A0] dark:bg-gray-700 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">💬</div>
              <h3 className="text-xl font-bold text-[#2C1810] dark:text-white mb-2">Real Support</h3>
              <p className="text-[#6B5437] dark:text-gray-400">Call us, WhatsApp us, email us — real humans who know our products will help you.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8C9A0] dark:bg-gray-700 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">↩️</div>
              <h3 className="text-xl font-bold text-[#2C1810] dark:text-white mb-2">Hassle-Free Returns</h3>
              <p className="text-[#6B5437] dark:text-gray-400">7 days to return, no questions asked. We'll even pick it up from your doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-[#8B6F47] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="font-handwritten text-3xl text-[#E8C9A0] mb-6">What our customers say</p>
          <blockquote className="text-xl sm:text-2xl italic text-[#F5EDE0] leading-relaxed mb-6 font-serif">
            "Ordered the GFX mats for my Creta. Fit perfectly and quality is top notch. Delivery was quick too. Will order more stuff from here."
          </blockquote>
          <p className="text-[#E8C9A0] text-sm">— Rahul S., Pune</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1810] dark:text-white font-serif mb-4">
          Ready to upgrade your car?
        </h2>
        <p className="text-lg text-[#6B5437] dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Browse our collection of premium car accessories. Free delivery on orders above ₹2,000.
        </p>
        <button
          onClick={() => navigate({ page: 'shop' })}
          className="bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold px-10 py-4 rounded-full transition-all hover:scale-105 shadow-xl text-lg"
        >
          Start Shopping
        </button>
      </section>
    </div>
  );
};

export default HomePage;
