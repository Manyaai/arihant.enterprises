import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, Review, WishlistItem } from '../types';
import { products } from '../data/products';

import { User, Address, LoyaltyTransaction, BlogPost, Language } from '../types';

interface StoreContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  orders: Order[];
  reviews: Review[];
  recentlyViewed: number[];
  darkMode: boolean;
  toast: string | null;
  user: User | null;
  language: Language;
  loyaltyTransactions: LoyaltyTransaction[];
  blogPosts: BlogPost[];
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
  login: (email: string, password: string) => boolean;
  register: (userData: { name: string; email: string; phone: string; password: string }) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  addLoyaltyPoints: (points: number, type: LoyaltyTransaction['type'], description: string) => void;
  redeemLoyaltyPoints: (points: number) => boolean;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  getBlogPost: (id: string) => BlogPost | undefined;
  getRecommendedProducts: (productId?: number) => Product[];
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

  // Safe localStorage setter with error handling - DEFINED BEFORE USE
  const safeSetItem = (key: string, value: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Failed to save ${key} to localStorage:`, error);
    }
  };

  const [cart, setCart] = useState<CartItem[]>(() => safeGetItem('arihant_cart', []));
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => safeGetItem('arihant_wishlist', []));
  const [orders, setOrders] = useState<Order[]>(() => safeGetItem('arihant_orders', []));
  const [reviews, setReviews] = useState<Review[]>(() => safeGetItem('arihant_reviews', []));
  const [recentlyViewed, setRecentlyViewed] = useState<number[]>(() => safeGetItem('arihant_recent', []));
  const [darkMode, setDarkMode] = useState(() => safeGetItem('arihant_darkmode', false));

  const [toast, setToast] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(() => safeGetItem('arihant_user', null));
  const [language, setLanguageState] = useState<Language>(() => safeGetItem('arihant_language', 'en'));
  const [loyaltyTransactions, setLoyaltyTransactions] = useState<LoyaltyTransaction[]>(() => safeGetItem('arihant_loyalty', []));

  // Blog posts data
  const [blogPosts] = useState<BlogPost[]>(() => safeGetItem('arihant_blog', [
    {
      id: 'monsoon-car-care',
      title: 'Monsoon Car Care Tips: Protect Your Vehicle',
      excerpt: 'Essential tips to keep your car in top condition during the rainy season.',
      content: 'The monsoon season can be tough on your car. Here are essential tips to protect your vehicle:\n\n1. **Use Quality Car Covers** - A good body cover protects from rain, dust, and bird droppings.\n\n2. **Waterproof Floor Mats** - Invest in 7D mats that are fully waterproof and easy to clean.\n\n3. **Regular Washing** - Wash your car weekly to remove acidic rain residue.\n\n4. **Check Wipers** - Replace worn wiper blades for clear visibility.\n\n5. **Underbody Coating** - Consider anti-rust coating for protection.\n\n6. **Interior Care** - Use dashboard covers to protect from humidity.\n\nAt Arihant Enterprises, we have all the accessories you need to protect your car during monsoon!',
      image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop',
      author: 'Arihant',
      date: '2024-06-15',
      category: 'Car Care',
      tags: ['monsoon', 'car care', 'protection'],
      readTime: 5
    },
    {
      id: 'best-car-mats',
      title: 'How to Choose the Best Car Mats for Your Vehicle',
      excerpt: 'A complete guide to selecting the right floor mats for your car.',
      content: 'Choosing the right car mats is crucial for protecting your vehicle interior. Here\'s what to consider:\n\n**1. Material Quality**\n- 7D mats offer superior protection with multiple layers\n- TPE mats are waterproof and durable\n- Leather mats provide premium look and feel\n\n**2. Fit and Coverage**\n- Universal fit vs custom-fit options\n- Full coverage vs partial coverage\n- Anti-skid backing for safety\n\n**3. Easy Maintenance**\n- Waterproof materials for easy cleaning\n- Removable designs\n- Stain-resistant surfaces\n\n**4. Brand Trust**\n- GFX offers premium 7D mats\n- Accurex provides all-weather protection\n- Look for warranty and customer support\n\n**Our Recommendation:**\nFor Indian roads, we recommend GFX Premium 7D mats. They\'re waterproof, anti-skid, and built to last. Available in Black, Beige, and Grey to match your car interior.',
      image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&h=600&fit=crop',
      author: 'Arihant',
      date: '2024-05-20',
      category: 'Buying Guide',
      tags: ['car mats', 'buying guide', 'floor protection'],
      readTime: 7
    },
    {
      id: 'summer-car-protection',
      title: 'Summer Car Protection: Beat the Heat',
      excerpt: 'Keep your car cool and protected during scorching summers.',
      content: 'Indian summers can damage your car\'s interior and exterior. Here\'s how to protect it:\n\n**1. Use Sunshades**\n- Windshield sunshades reduce interior temperature by 20°C\n- Protect dashboard from cracking\n- Easy to fold and store\n\n**2. Car Covers**\n- UV protection prevents paint fading\n- Breathable covers prevent moisture buildup\n- Essential for outdoor parking\n\n**3. Interior Care**\n- Use seat covers to protect leather\n- Dashboard covers prevent cracking\n- Air purifiers keep interior fresh\n\n**4. Regular Maintenance**\n- Wash car weekly to remove dust\n- Apply wax coating for paint protection\n- Check tyre pressure regularly (heat increases pressure)\n\n**5. Parking Tips**\n- Park in shade whenever possible\n- Use car covers if parking outdoors\n- Crack windows slightly for ventilation\n\nOur ShieldMax body covers and CoolShield sunshades are perfect for summer protection!',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      author: 'Arihant',
      date: '2024-04-10',
      category: 'Car Care',
      tags: ['summer', 'protection', 'sunshade'],
      readTime: 6
    },
    {
      id: 'car-interior-cleaning',
      title: 'Complete Guide to Car Interior Cleaning',
      excerpt: 'Step-by-step guide to make your car interior look brand new.',
      content: 'A clean car interior makes driving more enjoyable. Here\'s our complete cleaning guide:\n\n**What You\'ll Need:**\n- Microfiber cleaning cloths\n- Car vacuum cleaner\n- Dashboard cleaner\n- Leather conditioner (if applicable)\n- Glass cleaner\n\n**Step-by-Step Process:**\n\n**1. Remove Trash and Items**\n- Take out all personal items\n- Remove floor mats for separate cleaning\n\n**2. Vacuum Everything**\n- Use crevice tools for tight spaces\n- Clean seats, carpets, and trunk\n- Don\'t forget under seats\n\n**3. Clean Dashboard**\n- Use microfiber cloth with dashboard cleaner\n- Wipe in circular motions\n- Clean vents with soft brush\n\n**4. Clean Seats**\n- Fabric seats: Use upholstery cleaner\n- Leather seats: Use leather cleaner + conditioner\n- Don\'t forget seat belts\n\n**5. Clean Windows**\n- Use glass cleaner and microfiber cloth\n- Clean inside and outside\n- Streak-free finish\n\n**6. Clean Floor Mats**\n- Shake out loose dirt\n- Wash with water and soap\n- Let dry completely before reinstalling\n\n**Pro Tips:**\n- Clean regularly (weekly for best results)\n- Use quality cleaning products\n- Keep microfiber cloths in car for quick cleanups\n\nOur ShinePro microfiber cloth set and CleanPro vacuum cleaner make this easy!',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      author: 'Arihant',
      date: '2024-03-25',
      category: 'Maintenance',
      tags: ['cleaning', 'interior', 'maintenance'],
      readTime: 8
    },
    {
      id: 'essential-car-accessories',
      title: '10 Essential Car Accessories Every Owner Needs',
      excerpt: 'Must-have accessories to enhance your driving experience.',
      content: 'Whether you\'re a new car owner or looking to upgrade, these 10 accessories are essential:\n\n**1. Quality Floor Mats**\n- Protect your car\'s carpet\n- Easy to clean and maintain\n- Our pick: GFX Premium 7D Mats\n\n**2. Steering Cover**\n- Better grip and comfort\n- Protects steering wheel\n- Our pick: LuxeGrip Leather Cover\n\n**3. Phone Mount**\n- Safe navigation while driving\n- Hands-free calling\n- Our pick: TechGrip Gooseneck Mount\n\n**4. Car Charger**\n- Keep devices charged\n- Fast charging support\n- Our pick: PowerUp Dual USB Charger\n\n**5. Air Freshener**\n- Pleasant fragrance\n- Odor elimination\n- Our pick: AromaElite Perfume Set\n\n**6. Dashboard Cover**\n- Protects from sun damage\n- Reduces glare\n- Essential for Indian summers\n\n**7. Seat Covers**\n- Protect original seats\n- Easy to clean\n- Our pick: ComfortZone Premium Set\n\n**8. Car Cover**\n- Protects from weather\n- UV protection\n- Our pick: ShieldMax Full Body Cover\n\n**9. Cleaning Kit**\n- Microfiber cloths\n- Dashboard cleaner\n- Our pick: ShinePro Cloth Set\n\n**10. First Aid Kit**\n- Emergency preparedness\n- Keep in trunk\n- Essential for safety\n\n**Bonus: Dash Camera**\n- Record your drives\n- Insurance claims\n- Our pick: DriveEye HD Camera\n\nAll these accessories are available at Arihant Enterprises with quality assurance and easy returns!',
      image: 'https://images.unsplash.com/photo-1541316272398-a28e67686e82?w=800&h=600&fit=crop',
      author: 'Arihant',
      date: '2024-02-15',
      category: 'Buying Guide',
      tags: ['essentials', 'accessories', 'must-have'],
      readTime: 10
    }
  ]));

  // Translations
  const translations: Record<Language, Record<string, string>> = {
    en: {
      'home': 'Home',
      'shop': 'Shop',
      'about': 'About',
      'contact': 'Contact',
      'faq': 'FAQ',
      'cart': 'Cart',
      'wishlist': 'Wishlist',
      'account': 'Account',
      'track': 'Track Order',
      'blog': 'Blog',
      'search': 'Search products...',
      'addToCart': 'Add to Cart',
      'buyNow': 'Buy Now',
      'viewDetails': 'View Details',
      'freeDelivery': 'Free Delivery',
      'above2000': 'Above ₹2,000',
      'codAvailable': 'COD Available',
      'payOnDelivery': 'Pay on delivery',
      'easyReturns': 'Easy Returns',
      '7days': '7 days, no questions',
      'trustedSince': 'Trusted Since',
      'since2015': '2015'
    },
    hi: {
      'home': 'होम',
      'shop': 'शॉप',
      'about': 'हमारे बारे में',
      'contact': 'संपर्क',
      'faq': 'सवाल',
      'cart': 'कार्ट',
      'wishlist': 'विशलिस्ट',
      'account': 'अकाउंट',
      'track': 'ऑर्डर ट्रैक करें',
      'blog': 'ब्लॉग',
      'search': 'प्रोडक्ट खोजें...',
      'addToCart': 'कार्ट में डालें',
      'buyNow': 'अभी खरीदें',
      'viewDetails': 'विवरण देखें',
      'freeDelivery': 'मुफ्त डिलीवरी',
      'above2000': '₹2,000 से ऊपर',
      'codAvailable': 'COD उपलब्ध',
      'payOnDelivery': 'डिलीवरी पर भुगतान',
      'easyReturns': 'आसान रिटर्न',
      '7days': '7 दिन, कोई सवाल नहीं',
      'trustedSince': 'भरोसेमंद',
      'since2015': '2015 से'
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    safeSetItem('arihant_language', lang);
  };

  useEffect(() => { safeSetItem('arihant_cart', cart); }, [cart]);
  useEffect(() => { safeSetItem('arihant_wishlist', wishlist); }, [wishlist]);
  useEffect(() => { safeSetItem('arihant_orders', orders); }, [orders]);
  useEffect(() => { safeSetItem('arihant_reviews', reviews); }, [reviews]);
  useEffect(() => { safeSetItem('arihant_recent', recentlyViewed); }, [recentlyViewed]);
  useEffect(() => { safeSetItem('arihant_darkmode', darkMode); }, [darkMode]);

  // Apply dark mode class to <html> element for Tailwind dark: variants
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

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
    
    // Award loyalty points (1 point per ₹10 spent)
    const pointsEarned = Math.floor(orderData.total / 10);
    if (pointsEarned > 0 && user) {
      addLoyaltyPoints(pointsEarned, 'earned', `Earned on order #${orderId}`);
    }
    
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

  // User authentication
  const login = (email: string, password: string): boolean => {
    const users = safeGetItem<any[]>('arihant_users', []);
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      safeSetItem('arihant_user', userData);
      showToast(`Welcome back, ${userData.name}!`);
      return true;
    }
    showToast('Invalid email or password');
    return false;
  };

  const register = (userData: { name: string; email: string; phone: string; password: string }): boolean => {
    const users = safeGetItem<any[]>('arihant_users', []);
    if (users.find(u => u.email === userData.email)) {
      showToast('Email already registered');
      return false;
    }
    
    const newUser: User = {
      id: `USR${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      addresses: [],
      loyaltyPoints: 100, // Welcome bonus
      referralCode: `ARI${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString()
    };
    
    users.push({ ...newUser, password: userData.password });
    safeSetItem('arihant_users', users);
    setUser(newUser);
    safeSetItem('arihant_user', newUser);
    
    // Add welcome bonus to loyalty
    addLoyaltyPoints(100, 'earned', 'Welcome bonus');
    showToast(`Welcome, ${newUser.name}! You earned 100 loyalty points!`);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('arihant_user');
    showToast('Logged out successfully');
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    safeSetItem('arihant_user', updated);
    
    // Update in users array
    const users = safeGetItem<any[]>('arihant_users', []);
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates };
      safeSetItem('arihant_users', users);
    }
    
    showToast('Profile updated');
  };

  // Address management
  const addAddress = (address: Omit<Address, 'id'>) => {
    if (!user) return;
    const newAddress: Address = {
      ...address,
      id: `ADDR${Date.now()}`
    };
    const updated = { ...user, addresses: [...user.addresses, newAddress] };
    setUser(updated);
    safeSetItem('arihant_user', updated);
    showToast('Address added');
  };

  const removeAddress = (addressId: string) => {
    if (!user) return;
    const updated = { ...user, addresses: user.addresses.filter(a => a.id !== addressId) };
    setUser(updated);
    safeSetItem('arihant_user', updated);
    showToast('Address removed');
  };

  const setDefaultAddress = (addressId: string) => {
    if (!user) return;
    const updated = {
      ...user,
      addresses: user.addresses.map(a => ({ ...a, isDefault: a.id === addressId }))
    };
    setUser(updated);
    safeSetItem('arihant_user', updated);
    showToast('Default address updated');
  };

  // Loyalty points
  const addLoyaltyPoints = (points: number, type: LoyaltyTransaction['type'], description: string) => {
    if (!user) return;
    
    const transaction: LoyaltyTransaction = {
      id: `LOY${Date.now()}`,
      userId: user.id,
      points,
      type,
      description,
      date: new Date().toISOString()
    };
    
    const newTransactions = [transaction, ...loyaltyTransactions];
    setLoyaltyTransactions(newTransactions);
    safeSetItem('arihant_loyalty', newTransactions);
    
    const updated = { ...user, loyaltyPoints: user.loyaltyPoints + points };
    setUser(updated);
    safeSetItem('arihant_user', updated);
  };

  const redeemLoyaltyPoints = (points: number): boolean => {
    if (!user || user.loyaltyPoints < points) {
      showToast('Insufficient loyalty points');
      return false;
    }
    
    // Only add the transaction record - don't double-deduct
    const transaction: LoyaltyTransaction = {
      id: `LOY${Date.now()}`,
      userId: user.id,
      points: -points,
      type: 'redeemed',
      description: 'Points redeemed',
      date: new Date().toISOString()
    };
    
    const newTransactions = [transaction, ...loyaltyTransactions];
    setLoyaltyTransactions(newTransactions);
    safeSetItem('arihant_loyalty', newTransactions);
    
    // Update user points (only deduct once)
    const updated = { ...user, loyaltyPoints: user.loyaltyPoints - points };
    setUser(updated);
    safeSetItem('arihant_user', updated);
    
    showToast(`${points} points redeemed successfully`);
    return true;
  };

  // Blog
  const getBlogPost = (id: string): BlogPost | undefined => {
    return blogPosts.find(post => post.id === id);
  };

  // Product recommendations
  const getRecommendedProducts = (productId?: number): Product[] => {
    if (productId) {
      const product = products.find(p => p.id === productId);
      if (product?.relatedProducts) {
        return product.relatedProducts
          .map(id => products.find(p => p.id === id))
          .filter(Boolean) as Product[];
      }
    }
    
    // If no product ID or no related products, return popular items
    return [...products]
      .sort((a, b) => b.reviews - a.reviews)
      .slice(0, 4);
  };

  // Save loyalty transactions
  useEffect(() => { safeSetItem('arihant_loyalty', loyaltyTransactions); }, [loyaltyTransactions]);

  // Update order status (admin function)
  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showToast(`Order #${orderId} updated to ${status}`);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      cart, wishlist, orders, reviews, recentlyViewed, darkMode, toast,
      user, language, loyaltyTransactions, blogPosts,
      addToCart, removeFromCart, updateCartQuantity, clearCart,
      addToWishlist, removeFromWishlist, isInWishlist,
      placeOrder, addReview, getProductReviews,
      addToRecentlyViewed, toggleDarkMode, showToast,
      login, register, logout, updateUser,
      addAddress, removeAddress, setDefaultAddress,
      addLoyaltyPoints, redeemLoyaltyPoints, updateOrderStatus,
      setLanguage, t, getBlogPost, getRecommendedProducts,
      cartTotal, cartCount
    }}>
      {children}
    </StoreContext.Provider>
  );
};
