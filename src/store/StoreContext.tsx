import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, Review, WishlistItem } from '../types';
import { products } from '../data/products';

interface StoreContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  orders: Order[];
  reviews: Review[];
  recentlyViewed: number[];
  darkMode: boolean;
  toast: string | null;
  addToCart: (product: Product, quantity?: number, variantId?: string) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => string;
  addReview: (review: Omit<Review, 'id' | 'date' | 'helpful'>) => void;
  getProductReviews: (productId: number) => Review[];
  addToRecentlyViewed: (productId: number) => void;
  toggleDarkMode: () => void;
  showToast: (message: string) => void;
  cartTotal: number;
  cartCount: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Safe localStorage getter with error handling
  const safeGetItem = <T,>(key: string, defaultValue: T): T => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch (error) {
      console.warn(`Failed to load ${key} from localStorage:`, error);
      return defaultValue;
    }
  };

  const [cart, setCart] = useState<CartItem[]>(() => safeGetItem('arihant_cart', []));
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => safeGetItem('arihant_wishlist', []));
  const [orders, setOrders] = useState<Order[]>(() => safeGetItem('arihant_orders', []));
  const [reviews, setReviews] = useState<Review[]>(() => safeGetItem('arihant_reviews', []));
  const [recentlyViewed, setRecentlyViewed] = useState<number[]>(() => safeGetItem('arihant_recent', []));
  const [darkMode, setDarkMode] = useState(() => safeGetItem('arihant_darkmode', false));

  const [toast, setToast] = useState<string | null>(null);

  // Safe localStorage setter with error handling
  const safeSetItem = (key: string, value: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Failed to save ${key} to localStorage:`, error);
    }
  };

  useEffect(() => { safeSetItem('arihant_cart', cart); }, [cart]);
  useEffect(() => { safeSetItem('arihant_wishlist', wishlist); }, [wishlist]);
  useEffect(() => { safeSetItem('arihant_orders', orders); }, [orders]);
  useEffect(() => { safeSetItem('arihant_reviews', reviews); }, [reviews]);
  useEffect(() => { safeSetItem('arihant_recent', recentlyViewed); }, [recentlyViewed]);
  useEffect(() => { safeSetItem('arihant_darkmode', darkMode); }, [darkMode]);

  // Cross-tab sync
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'arihant_cart' && e.newValue) {
        try {
          setCart(JSON.parse(e.newValue));
        } catch (error) {
          console.warn('Failed to parse cart from storage:', error);
        }
      }
      if (e.key === 'arihant_wishlist' && e.newValue) {
        try {
          setWishlist(JSON.parse(e.newValue));
        } catch (error) {
          console.warn('Failed to parse wishlist from storage:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product: Product, quantity = 1, variantId?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.variantId === variantId);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id && item.variantId === variantId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, variantId }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return removeFromCart(productId);
    setCart(prev => prev.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const addToWishlist = (productId: number) => {
    if (!wishlist.some(item => item.productId === productId)) {
      setWishlist(prev => [...prev, { productId, addedAt: new Date().toISOString() }]);
    }
  };

  const removeFromWishlist = (productId: number) => {
    setWishlist(prev => prev.filter(item => item.productId !== productId));
  };

  const isInWishlist = (productId: number) => wishlist.some(item => item.productId === productId);

  const placeOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): string => {
    const orderId = `AE${Date.now().toString(36).toUpperCase()}`;
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return orderId;
  };

  const addReview = (review: Omit<Review, 'id' | 'date' | 'helpful'>) => {
    const newReview: Review = {
      ...review,
      id: `REV${Date.now()}`,
      date: new Date().toISOString(),
      helpful: 0
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const getProductReviews = (productId: number) => reviews.filter(r => r.productId === productId);

  const addToRecentlyViewed = (productId: number) => {
    setRecentlyViewed((prev: number[]) => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  };

  const toggleDarkMode = () => setDarkMode((prev: boolean) => !prev);

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      cart, wishlist, orders, reviews, recentlyViewed, darkMode, toast,
      addToCart, removeFromCart, updateCartQuantity, clearCart,
      addToWishlist, removeFromWishlist, isInWishlist,
      placeOrder, addReview, getProductReviews,
      addToRecentlyViewed, toggleDarkMode, showToast,
      cartTotal, cartCount
    }}>
      {children}
    </StoreContext.Provider>
  );
};
