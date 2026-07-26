export type PageType = 
  | 'home' 
  | 'shop' 
  | 'product' 
  | 'about' 
  | 'track' 
  | 'faq' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'shipping-policy' 
  | 'refund-policy'
  | 'silk-motion';

export interface ProductVariant {
  id: string;
  name: string;
  colorHex?: string;
  inStock: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: 'Home & Living' | 'Carry & Travel' | 'Workspace & Tech' | 'Wellness & Grooming';
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  images: string[];
  description: string;
  narrativeStory: string;
  features: string[];
  specifications: Record<string, string>;
  stockCount: number;
  variants: ProductVariant[];
  reviews: ProductReview[];
  tags: string[];
}

export interface CartItem {
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
}

export interface TrackingStep {
  status: string;
  location: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface OrderTrackInfo {
  orderId: string;
  email: string;
  customerName: string;
  status: 'Order Placed' | 'In Processing' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  carrier: string;
  trackingNumber: string;
  estimatedDelivery: string;
  shippingAddress: string;
  steps: TrackingStep[];
  items: {
    productTitle: string;
    variantName: string;
    quantity: number;
    price: number;
    image: string;
  }[];
}
