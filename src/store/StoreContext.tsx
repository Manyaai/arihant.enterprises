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
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('arihant_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem('arihant_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('arihant_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('arihant_reviews');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<number[]>(() => {
    const saved = localStorage.getItem('arihant_recent');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('arihant_darkmode');
    return saved ? JSON.parse(saved) : false;
  });

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => { localStorage.setItem('arihant_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('arihant_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('arihant_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('arihant_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('arihant_recent', JSON.stringify(recentlyViewed)); }, [recentlyViewed]);
  useEffect(() => { localStorage.setItem('arihant_darkmode', JSON.stringify(darkMode)); }, [darkMode]);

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
