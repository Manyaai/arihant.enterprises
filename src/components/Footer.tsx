import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Route, Category } from '../types';

interface FooterProps {
  navigate: (route: Route) => void;
}

const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleCategoryClick = (cat: Category) => {
    navigate({ page: 'shop', category: cat });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      localStorage.setItem('arihant_newsletter', email);
      showToast('Subscribed! Check your email for ₹200 off coupon.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 dark:bg-black text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-lg">A</div>
              <div>
                <h3 className="text-base font-extrabold text-white tracking-tight">Arihant Enterprises</h3>
                <p className="text-xs text-blue-400 font-medium">Est. 2015</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Your trusted shop for quality car accessories. Serving customers across India since 2015.
            </p>
            <div className="flex gap-2">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors" aria-label="WhatsApp">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href="tel:+919876543210" className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Call">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </a>
              <a href="mailto:orders@arihantenterprises.in" className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Email">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => handleCategoryClick('car-mats')} className="hover:text-blue-400 transition-colors">Car Mats</button></li>
              <li><button onClick={() => handleCategoryClick('steering-covers')} className="hover:text-blue-400 transition-colors">Steering Covers</button></li>
              <li><button onClick={() => handleCategoryClick('body-covers')} className="hover:text-blue-400 transition-colors">Body Covers</button></li>
              <li><button onClick={() => handleCategoryClick('car-perfumes')} className="hover:text-blue-400 transition-colors">Car Perfumes</button></li>
              <li><button onClick={() => handleCategoryClick('seat-covers')} className="hover:text-blue-400 transition-colors">Seat Covers</button></li>
              <li><button onClick={() => navigate({ page: 'shop' })} className="hover:text-blue-400 transition-colors">All Products</button></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Help</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigate({ page: 'track' })} className="hover:text-blue-400 transition-colors">Track Order</button></li>
              <li><button onClick={() => navigate({ page: 'blog' })} className="hover:text-blue-400 transition-colors">Blog</button></li>
              <li><button onClick={() => navigate({ page: 'faq' })} className="hover:text-blue-400 transition-colors">FAQ</button></li>
              <li><button onClick={() => navigate({ page: 'contact' })} className="hover:text-blue-400 transition-colors">Contact Us</button></li>
              <li><button onClick={() => navigate({ page: 'about' })} className="hover:text-blue-400 transition-colors">About Us</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="tel:+919876543210" className="flex items-center gap-2 hover:text-blue-400 transition-colors">📞 +91 98765 43210</a></li>
              <li><a href="mailto:orders@arihantenterprises.in" className="flex items-center gap-2 hover:text-blue-400 transition-colors">✉️ orders@arihantenterprises.in</a></li>
              <li className="flex items-center gap-2">🕐 Mon–Sat, 10am – 7pm</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-slate-800">
              <p className="text-xs text-slate-500 mb-2">We accept</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-slate-800 px-2.5 py-1 rounded-md text-slate-300">COD</span>
                <span className="bg-slate-800 px-2.5 py-1 rounded-md text-slate-300">UPI</span>
                <span className="bg-slate-800 px-2.5 py-1 rounded-md text-slate-300">Cards</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 sm:p-8 text-center">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2 tracking-tight">Get ₹200 Off Your First Order</h3>
            <p className="text-blue-100 text-sm mb-4">Subscribe to our newsletter for exclusive deals and new arrivals.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:border-white/40"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500">© 2025 Arihant Enterprises. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate({ page: 'admin' })} className="text-xs text-slate-500 hover:text-blue-400 transition-colors">Staff Login</button>
            <p className="text-xs text-slate-500">Made with ❤️ in India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
