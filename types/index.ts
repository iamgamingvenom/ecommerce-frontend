export interface Variant {
  id: number;
  size: string;
  color: string;
  sku: string;
  price: string;
  stock_quantity: number;
  image_url: string | null;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  base_price: string;
  is_active: boolean;
  variants: Variant[];
}

export interface ProductListItem {
  id: number;
  name: string;
  slug: string;
  base_price: string;
  is_active: boolean;
  category_id: number;
  category_name: string | null;
  image_url: string | null;
}

export interface CartItem {
  id: number;
  variant_id: number;
  quantity: number;
  unit_price: string;
  line_total: string;
  product_id: number;
  product_name: string;
  product_slug: string;
  size: string;
  color: string;
  image_url: string | null;
}

export interface Cart {
  id: number;
  items: CartItem[];
  subtotal: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  is_admin: boolean;
  is_active: boolean;
}

export interface OrderItem {
  id: number;
  variant_id: number;
  quantity: number;
  unit_price: number;
}

export interface Order {
  id: number;
  user_id: number;
  address_id: number;
  status: string;
  total_amount: number;
  created_at: string;
  items: OrderItem[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
}

export interface MediaAsset {
  id: number;
  filename: string;
  s3_url: string;
  created_at: string;
}

export interface Address {
  id: number;
  user_id: number;
  line1: string;
  city: string;
  region: string;
  phone: string;
  is_default: boolean;
}
