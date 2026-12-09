import { Product } from '@/data/products';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const AUTH_TOKEN_KEY = 'brixo_admin_token';
const AUTH_USER_KEY = 'brixo_admin_user';

export interface DashboardStats {
  totalProducts: number;
  inStockCount: number;
  outOfStockCount: number;
  totalInventoryValue: number;
  categoryBreakdown: Record<string, number>;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  count?: number;
}

export interface AdminUser {
  username: string;
  name: string;
  role: string;
}

export const apiService = {
  // Authentication Helpers
  getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY);
  },

  getCurrentUser(): AdminUser | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(AUTH_USER_KEY) || sessionStorage.getItem(AUTH_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    const token = this.getAuthToken();
    return Boolean(token);
  },

  async login(username: string, password: string): Promise<{ success: boolean; user?: AdminUser; error?: string }> {
    // Check credentials against backend API
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem(AUTH_TOKEN_KEY, data.token || 'brixo-admin-token-daham-2026');
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user || { username: 'daham', name: 'Daham', role: 'admin' }));
        }
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.message || 'Invalid username or password' };
      }
    } catch (err) {
      // Offline fallback: hardcoded check for username=daham / password=daham123
      if (username === 'daham' && password === 'daham123') {
        const user: AdminUser = { username: 'daham', name: 'Daham', role: 'admin' };
        if (typeof window !== 'undefined') {
          localStorage.setItem(AUTH_TOKEN_KEY, 'brixo-admin-token-daham-2026');
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        }
        return { success: true, user };
      }
      return { success: false, error: 'Invalid username or password' };
    }
  },

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
      sessionStorage.removeItem(AUTH_USER_KEY);
    }
  },

  // Helper for Authorization Headers
  getHeaders(includeAuth = false): HeadersInit {
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    };
    if (includeAuth) {
      const token = this.getAuthToken() || 'brixo-admin-token-daham-2026';
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  },

  // Check if backend API is online
  async checkHealth(): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/health`, {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  // Get all products with optional filters
  async getProducts(params?: {
    category?: string;
    brand?: string;
    stock?: 'all' | 'in' | 'out';
    search?: string;
    sort?: string;
  }): Promise<Product[]> {
    try {
      const query = new URLSearchParams();
      if (params?.category && params.category !== 'all') query.append('category', params.category);
      if (params?.brand && params.brand !== 'all') query.append('brand', params.brand);
      if (params?.stock && params.stock !== 'all') query.append('stock', params.stock);
      if (params?.search) query.append('search', params.search);
      if (params?.sort) query.append('sort', params.sort);

      const url = `${API_BASE_URL}/products${query.toString() ? `?${query.toString()}` : ''}`;
      const res = await fetch(url, {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const json: ApiResponse<Product[]> = await res.json();
      return json.data || [];
    } catch (err) {
      console.error('Failed to fetch products from backend:', err);
      throw err;
    }
  },

  // Get product by ID
  async getProductById(id: string): Promise<Product | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) return null;
      const json: ApiResponse<Product> = await res.json();
      return json.data;
    } catch (err) {
      console.error(`Failed to fetch product ${id}:`, err);
      return null;
    }
  },

  // Create new product (Protected)
  async createProduct(productData: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(productData)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to create product' }));
      throw new Error(err.message || 'Failed to create product');
    }

    const json: ApiResponse<Product> = await res.json();
    return json.data;
  },

  // Update existing product (Protected)
  async updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: this.getHeaders(true),
      body: JSON.stringify(productData)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to update product' }));
      throw new Error(err.message || 'Failed to update product');
    }

    const json: ApiResponse<Product> = await res.json();
    return json.data;
  },

  // Toggle inStock status or set stock count (Protected)
  async toggleStock(id: string, inStock?: boolean, stockCount?: number): Promise<{ id: string; inStock: boolean; stockCount: number }> {
    const body: Record<string, any> = {};
    if (inStock !== undefined) body.inStock = inStock;
    if (stockCount !== undefined) body.stockCount = stockCount;

    const res = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}/stock`, {
      method: 'PATCH',
      headers: this.getHeaders(true),
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to update stock' }));
      throw new Error(err.message || 'Failed to update stock');
    }

    const json: ApiResponse<{ id: string; inStock: boolean; stockCount: number }> = await res.json();
    return json.data;
  },

  // Delete product (Protected)
  async deleteProduct(id: string): Promise<boolean> {
    const res = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: this.getHeaders(true)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to delete product' }));
      throw new Error(err.message || 'Failed to delete product');
    }

    return true;
  },

  // Get inventory and dashboard stats
  async getStats(): Promise<DashboardStats> {
    try {
      const res = await fetch(`${API_BASE_URL}/products/stats`, {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const json: ApiResponse<DashboardStats> = await res.json();
      return json.data;
    } catch (err) {
      console.error('Failed to fetch stats:', err);
      throw err;
    }
  }
};
