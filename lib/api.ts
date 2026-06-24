import { getToken } from "./auth";
import type { Product, ProductListItem, Cart, User, Category, MediaAsset, Order, Address } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  auth: boolean = false
): Promise<T> {
  if (!API_URL) {
    throw new ApiError(500, "NEXT_PUBLIC_API_URL is not configured");
  }
  const headers: Record<string, string> = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  if (typeof window !== "undefined") {
    let guestId = localStorage.getItem("guest_id");
    if (!guestId) {
      guestId = crypto.randomUUID();
      localStorage.setItem("guest_id", guestId);
    }
    headers["X-Guest-ID"] = guestId;
  }

  const url = `${API_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: res.statusText }));
    throw new ApiError(
      res.status,
      body.detail || `Request failed for ${url} with status ${res.status}`
    );
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    request<User>("/auth/register", { method: "POST", body: JSON.stringify(data) }),

  login: async (email: string, password: string) => {
    const form = new URLSearchParams();
    form.set("username", email);
    form.set("password", password);
    
    const headers: Record<string, string> = { "Content-Type": "application/x-www-form-urlencoded" };
    if (typeof window !== "undefined") {
      const guestId = localStorage.getItem("guest_id");
      if (guestId) {
        headers["X-Guest-ID"] = guestId;
      }
    }

    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers,
      body: form.toString(),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({ detail: "Login failed" }));
      throw new ApiError(res.status, body.detail);
    }
    return res.json() as Promise<{ access_token: string; token_type: string }>;
  },

  getProducts: (categoryId?: number, includeInactive?: boolean, searchQuery?: string) => {
    const params = new URLSearchParams();
    if (categoryId) params.append("category_id", categoryId.toString());
    if (includeInactive) params.append("include_inactive", "true");
    if (searchQuery) params.append("search", searchQuery);
    return request<ProductListItem[]>(`/products/?${params.toString()}`);
  },

  getProduct: (slug: string) => request<Product>(`/products/${slug}`),

  getCart: () => request<Cart>("/cart/", {}, true),

  addToCart: (variantId: number, quantity: number) =>
    request<Cart>(
      "/cart/items",
      { method: "POST", body: JSON.stringify({ variant_id: variantId, quantity }) },
      true
    ),

  removeFromCart: (itemId: number) =>
    request<Cart>(`/cart/items/${itemId}`, { method: "DELETE" }, true),

  getMe: () => request<User>("/auth/me", {}, true),

  updateCartItemQuantity: (itemId: number, quantity: number) =>
    request<Cart>(
      `/cart/items/${itemId}`,
      { method: "PATCH", body: JSON.stringify({ quantity }) },
      true
    ),

  listCategories: () => request<Category[]>("/admin/categories", {}, true),

  getCategories: () => request<Category[]>("/categories/"),

  createCategory: (data: { name: string; slug: string }) =>
    request<Category>(
      "/admin/categories",
      { method: "POST", body: JSON.stringify(data) },
      true
    ),

  createProduct: (data: {
    category_id: number;
    name: string;
    slug: string;
    description?: string;
    base_price: string;
  }) =>
    request<Product>(
      "/admin/products",
      { method: "POST", body: JSON.stringify(data) },
      true
    ),

  createVariant: (
    productId: number,
    data: {
      size: string;
      color: string;
      sku: string;
      price: string;
      stock_quantity: number;
      image_url?: string;
    }
  ) =>
    request(
      `/admin/products/${productId}/variants`,
      { method: "POST", body: JSON.stringify(data) },
      true
    ),

  updateCategory: (id: number, data: Partial<{ name: string; slug: string; is_active: boolean }>) =>
    request<Category>(`/admin/categories/${id}`, { method: "PATCH", body: JSON.stringify(data) }, true),

  deleteCategory: (id: number) =>
    request(`/admin/categories/${id}`, { method: "DELETE" }, true),

  updateProduct: (id: number, data: Partial<{ name: string; slug: string; description: string; base_price: string; is_active: boolean; category_id: number }>) =>
    request<Product>(`/admin/products/${id}`, { method: "PATCH", body: JSON.stringify(data) }, true),

  deleteProduct: (id: number) =>
    request(`/admin/products/${id}`, { method: "DELETE" }, true),

  updateVariant: (id: number, data: Partial<{ size: string; color: string; sku: string; price: string; stock_quantity: number; image_url: string }>) =>
    request(`/admin/variants/${id}`, { method: "PATCH", body: JSON.stringify(data) }, true),

  deleteVariant: (id: number) =>
    request(`/admin/variants/${id}`, { method: "DELETE" }, true),

  uploadImage: async (file: File): Promise<MediaAsset> => {
    const form = new FormData();
    form.append("file", file);
    const token = getToken();
    const res = await fetch(`${API_URL}/admin/upload-image`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({ detail: "Upload failed" }));
      throw new ApiError(res.status, body.detail);
    }
    return res.json();
  },

  getSettings: () => request<Record<string, string>>("/settings"),

  updateSettings: (data: Record<string, string>) =>
    request<Record<string, string>>("/settings/admin", {
      method: "PATCH",
      body: JSON.stringify(data),
    }, true),

  getUsers: () => request<User[]>("/admin/users", {}, true),

  updateUserStatus: (userId: number, isActive: boolean) =>
    request<User>(`/admin/users/${userId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ is_active: isActive }),
    }, true),

  getUserOrders: (userId: number) => request<Order[]>(`/admin/users/${userId}/orders`, {}, true),

  listMediaAssets: () => request<MediaAsset[]>("/admin/media-assets", {}, true),

  deleteMediaAsset: (id: number) =>
    request(`/admin/media-assets/${id}`, { method: "DELETE" }, true),

  createOrder: (addressId: number) =>
    request<{ order: Order; authorization_url: string; reference: string }>(
      "/orders",
      { method: "POST", body: JSON.stringify({ address_id: addressId }) },
      true
    ),

  verifyOrder: (reference: string) =>
    request<Order>(
      "/orders/verify",
      { method: "POST", body: JSON.stringify({ reference }) },
      true
    ),

  listOrders: () => request<Order[]>("/orders", {}, true),

  getOrder: (orderId: number) => request<Order>(`/orders/${orderId}`, {}, true),

  getAddresses: () => request<Address[]>("/addresses", {}, true),

  createAddress: (data: { line1: string; city: string; region: string; phone: string; is_default?: boolean }) =>
    request<Address>(
      "/addresses",
      { method: "POST", body: JSON.stringify(data) },
      true
    ),

  listAdminOrders: () => request<Order[]>("/admin/orders", {}, true),

  updateOrderStatus: (orderId: number, status: string) =>
    request<Order>(
      `/admin/orders/${orderId}/status`,
      { method: "PATCH", body: JSON.stringify({ status }) },
      true
    ),

  getReviews: (slug: string) => request<any[]>(`/products/${slug}/reviews`),

  createReview: (productId: number, data: { rating: number; comment: string }) =>
    request<any>(
      `/products/${productId}/reviews`,
      { method: "POST", body: JSON.stringify(data) },
      true
    ),

  getWishlist: () => request<any[]>("/wishlist", {}, true),

  addToWishlist: (productId: number) =>
    request<any>(
      "/wishlist",
      { method: "POST", body: JSON.stringify({ product_id: productId }) },
      true
    ),

  removeFromWishlist: (itemId: number) =>
    request(`/wishlist/${itemId}`, { method: "DELETE" }, true),
};

export { ApiError };
