export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  image: string;
  images?: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  tag?: string;
  variants?: { id: string; name: string; color?: string; inStock: boolean }[];
  relatedProducts?: number[];
  specifications?: Record<string, string>;
  installationGuide?: string;
  compatibleCars?: string[];
  stockCount?: number;
  viewers?: number;
  seedReviews?: { name: string; rating: number; comment: string; date: string; verified: boolean }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  variantId?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: { name: string; email: string; phone: string; address: string; city: string; pincode: string };
  subtotal: number;
  shipping: number;
  gst: number;
  total: number;
  promoDiscount?: number;
  promoCode?: string;
  giftWrap?: boolean;
  giftMessage?: string;
  paymentMethod: 'cod' | 'upi';
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: number;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export interface WishlistItem {
  productId: number;
  addedAt: string;
}

export type Category = 'all' | 'car-mats' | 'steering-covers' | 'body-covers' | 'car-perfumes' | 'seat-covers' | 'accessories';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  loyaltyPoints: number;
  referralCode: string;
  referredBy?: string;
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  points: number;
  type: 'earned' | 'redeemed' | 'referral';
  description: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  readTime: number;
}

export type Language = 'en' | 'hi';

export type Route =
  | { page: 'home' }
  | { page: 'shop'; category?: string; search?: string }
  | { page: 'product'; id: number }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'order-success'; orderId: string }
  | { page: 'track' }
  | { page: 'wishlist' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'faq' }
  | { page: 'admin' }
  | { page: 'not-found' }
  | { page: 'account' }
  | { page: 'account-orders' }
  | { page: 'account-addresses' }
  | { page: 'account-loyalty' }
  | { page: 'account-referral' }
  | { page: 'blog' }
  | { page: 'blog-post'; id: string };
