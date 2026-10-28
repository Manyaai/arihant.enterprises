import React, { Suspense, lazy } from 'react';
import { useState, useEffect, useCallback } from 'react';
import { StoreProvider, useStore } from './store/StoreContext';
import { Route } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import ProductPage from './components/ProductPage';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage';
import OrderSuccessPage from './components/OrderSuccessPage';
import BottomNav from './components/BottomNav';
import SocialProofNotification from './components/SocialProofNotification';
import NewsletterPopup from './components/NewsletterPopup';
import CookieConsent from './components/CookieConsent';
import BackToTop from './components/BackToTop';
import ErrorBoundary from './components/ErrorBoundary';
import LanguageToggle from './components/LanguageToggle';

// Lazy load less critical pages for better performance
const TrackOrderPage = lazy(() => import('./components/TrackOrderPage'));
const WishlistPage = lazy(() => import('./components/WishlistPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const FAQPage = lazy(() => import('./components/FAQPage'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));
const AccountPage = lazy(() => import('./components/AccountPage'));
const AccountOrdersPage = lazy(() => import('./components/AccountOrdersPage'));
const AccountAddressesPage = lazy(() => import('./components/AccountAddressesPage'));
const AccountLoyaltyPage = lazy(() => import('./components/AccountLoyaltyPage'));
const AccountReferralPage = lazy(() => import('./components/AccountReferralPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const BlogPostPage = lazy(() => import('./components/BlogPostPage'));

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-[#E8C9A0] border-t-[#8B6F47] rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-[#6B5437] dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

// Parse hash into Route
const parseHash = (): Route => {
  const hash = window.location.hash.slice(1) || 'home';
  const parts = hash.split('/');
  switch (parts[0]) {
    case 'home': return { page: 'home' };
    case 'shop': {
      const category = parts[1] && parts[1] !== 'search' ? parts[1] : undefined;
      // Handle search: #shop/search/query
      if (parts[1] === 'search' && parts[2]) {
        return { page: 'shop', search: decodeURIComponent(parts[2]) };
      }
      return { page: 'shop', category };
    }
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
    case 'account': return { page: 'account' };
    case 'account-orders': return { page: 'account-orders' };
    case 'account-addresses': return { page: 'account-addresses' };
    case 'account-loyalty': return { page: 'account-loyalty' };
    case 'account-referral': return { page: 'account-referral' };
    case 'blog': return { page: 'blog' };
    case 'blog-post': return { page: 'blog-post', id: parts[1] || '' };
    case 'not-found': return { page: 'not-found' };
    default: return { page: 'home' };
  }
};

// Convert Route to hash string
const routeToHash = (route: Route): string => {
  switch (route.page) {
    case 'home': return '#home';
    case 'shop': {
      if (route.search) return `#shop/search/${encodeURIComponent(route.search)}`;
      if (route.category) return `#shop/${route.category}`;
      return '#shop';
    }
    case 'product': return `#product/${route.id}`;
    case 'cart': return '#cart';
    case 'checkout': return '#checkout';
    case 'order-success': return `#order-success/${route.orderId}`;
    case 'track': return '#track';
    case 'wishlist': return '#wishlist';
    case 'about': return '#about';
    case 'contact': return '#contact';
    case 'faq': return '#faq';
    case 'admin': return '#admin';
    case 'account': return '#account';
    case 'account-orders': return '#account-orders';
    case 'account-addresses': return '#account-addresses';
    case 'account-loyalty': return '#account-loyalty';
    case 'account-referral': return '#account-referral';
    case 'blog': return '#blog';
    case 'blog-post': return `#blog-post/${route.id}`;
    case 'not-found': return '#not-found';
    default: return '#home';
  }
};

// Router Hook
const useRouter = () => {
  const [route, setRoute] = useState<Route>(parseHash);

  // Listen for hash changes (browser back/forward, manual URL changes)
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((newRoute: Route) => {
    const hash = routeToHash(newRoute);
    // Only update if hash actually changes to avoid unnecessary re-renders
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute(newRoute);
    window.scrollTo(0, 0);
  }, []);

  return { route, navigate };
};

const AppContent: React.FC = () => {
  const { route, navigate } = useRouter();
  const { darkMode, toast } = useStore();

  const showHeader = route.page !== 'admin';
  const showFooter = route.page !== 'admin' && route.page !== 'checkout' && route.page !== 'order-success';
  const showBottomNav = route.page !== 'admin' && route.page !== 'checkout' && route.page !== 'order-success';

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-[#FAF7F2]'}`}>
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#8B6F47] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>
      
      {/* Toast Notification */}
      {toast && (
        <div 
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full shadow-xl text-sm font-semibold animate-fade-in"
          role="alert"
          aria-live="polite"
        >
          {toast}
        </div>
      )}

      {showHeader && <Header navigate={navigate} currentRoute={route} />}

      {route.page === 'home' && <HomePage navigate={navigate} />}
      {route.page === 'shop' && <ShopPage navigate={navigate} initialCategory={route.category} initialSearch={route.search} />}
      {route.page === 'product' && <ProductPage productId={route.id} navigate={navigate} />}
      {route.page === 'cart' && <CartPage navigate={navigate} />}
      {route.page === 'checkout' && <CheckoutPage navigate={navigate} />}
      {route.page === 'order-success' && <OrderSuccessPage orderId={route.orderId} navigate={navigate} />}
      
      <main id="main-content">
        <Suspense fallback={<LoadingFallback />}>
          <ErrorBoundary navigate={navigate}>
            {route.page === 'track' && <TrackOrderPage navigate={navigate} />}
            {route.page === 'wishlist' && <WishlistPage navigate={navigate} />}
            {route.page === 'about' && <AboutPage />}
            {route.page === 'contact' && <ContactPage />}
            {route.page === 'faq' && <FAQPage />}
            {route.page === 'admin' && <AdminPanel navigate={navigate} />}
            {route.page === 'account' && <AccountPage navigate={navigate} />}
            {route.page === 'account-orders' && <AccountOrdersPage navigate={navigate} />}
            {route.page === 'account-addresses' && <AccountAddressesPage navigate={navigate} />}
            {route.page === 'account-loyalty' && <AccountLoyaltyPage navigate={navigate} />}
            {route.page === 'account-referral' && <AccountReferralPage navigate={navigate} />}
            {route.page === 'blog' && <BlogPage navigate={navigate} />}
            {route.page === 'blog-post' && <BlogPostPage postId={route.id} navigate={navigate} />}
            {route.page === 'not-found' && <NotFoundPage navigate={navigate} />}
          </ErrorBoundary>
        </Suspense>
      </main>

      {showFooter && <Footer navigate={navigate} />}
      {showBottomNav && <BottomNav navigate={navigate} currentRoute={route} />}
      
      {/* Global Components */}
      <SocialProofNotification />
      <NewsletterPopup />
      <CookieConsent />
      <BackToTop />
      
      {/* WhatsApp Float */}
      <a
        href="https://wa.me/919876543210?text=Hi%2C%20I%20have%20a%20question%20about%20your%20products"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
        title="Chat with us"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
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
