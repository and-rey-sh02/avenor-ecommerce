export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isMain?: boolean;
}

export interface Size {
  id: string;
  name: string; // e.g. "38", "39", "S", "M", "L", "XL"
  available: boolean;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  materials: string;
  origin: string;
  category: Category;
  brand: Brand;
  images: ProductImage[];
  videoUrl?: string;
  sizes: Size[];
  colors: string[];
  gender?: 'men' | 'women' | 'unisex' | string;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  isSale?: boolean;
  featured?: boolean;
  rating?: number;
  reviewsCount?: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  zip: string;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CustomerInfo;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: 'pending' | 'processing' | 'completed';
}

export interface FilterState {
  searchQuery: string;
  category: string;
  brand: string;
  gender?: string;
  size: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
  minPrice?: number;
  maxPrice?: number;
  onlyNew?: boolean;
  onlySale?: boolean;
}
