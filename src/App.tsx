import React, { Suspense, lazy } from 'react';
import { useState, useEffect } from 'react';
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

// Lazy load less critical pages for better performance
const TrackOrderPage = lazy(() => import('./components/TrackOrderPage'));
const WishlistPage = lazy(() => import('./components/WishlistPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const FAQPage = lazy(() => import('./components/FAQPage'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-[#E8C9A0] border-t-[#8B6F47] rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-[#6B5437] dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

// Router Hook
const useRouter = () => {
  const [route, setRoute] = useState<Route>(() => {
    const hash = window.location.hash.slice(1) || 'home';
    const parts = hash.split('/');
    switch (parts[0]) {
      case 'home': return { page: 'home' };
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
      case 'not-found': return { page: 'not-found' };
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
      case 'not-found': hash = '#not-found'; break;
    }
    window.location.hash = hash;
    setRoute(newRoute);
    window.scrollTo(0, 0);
  };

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
          {route.page === 'track' && <TrackOrderPage navigate={navigate} />}
          {route.page === 'wishlist' && <WishlistPage navigate={navigate} />}
          {route.page === 'about' && <AboutPage />}
          {route.page === 'contact' && <ContactPage />}
          {route.page === 'faq' && <FAQPage />}
          {route.page === 'admin' && <AdminPanel navigate={navigate} />}
          {route.page === 'not-found' && <NotFoundPage navigate={navigate} />}
        </Suspense>
      </main>

      {showFooter && <Footer navigate={navigate} />}
      {showBottomNav && <BottomNav navigate={navigate} currentRoute={route} />}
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
