export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  inStock: boolean;
  stockCount: number;
  badge?: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  verifiedPurchase: boolean;
  comment: string;
  commentUrdu?: string;
  productName: string;
  productImage: string;
  userAvatar?: string;
}

export interface Reel {
  id: string;
  title: string;
  views: string;
  likes: string;
  thumbnail: string;
  videoUrl?: string;
  duration: string;
  productTitle: string;
  productPrice: number;
  productId: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  itemCount: number;
  featuredBrands?: string[];
  subcategories?: string[];
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phone: string;
  alternatePhone?: string;
  email?: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: 'cod' | 'jazzcash' | 'easypaisa';
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  advanceRequired: number;
  total: number;
  status: 'pending_advance' | 'confirmed' | 'processing' | 'shipped';
  createdAt: string;
}
