const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/api/v1';

function getAuthHeaders(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const token = localStorage.getItem('access_token');
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...getAuthHeaders(),
    ...(options.headers as Record<string, string> || {}),
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = body.message || `요청 실패 (${res.status})`;
    throw new Error(Array.isArray(message) ? message.join(', ') : message);
  }

  if (res.status === 204) return {} as T;
  return res.json();
}

// Auth
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  university: string;
  mannerScore: number;
  department?: string;
  profileImage?: string;
  createdAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export function login(email: string, password: string) {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function register(email: string, password: string, name: string) {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

// Products
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  status: string;
  images: string[];
  isbn?: string;
  sellerId: string;
  seller?: {
    id: string;
    name: string;
    university: string;
    department?: string;
    mannerScore: number;
    profileImage?: string;
  };
  viewCount: number;
  likeCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsResponse {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ProductFilters {
  category?: string;
  condition?: string;
  search?: string;
  sortBy?: string;
  page?: number;
  limit?: number;
}

export function getProducts(filters: ProductFilters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== 'all') {
      params.append(key, String(value));
    }
  });
  const qs = params.toString();
  return request<ProductsResponse>(`/products${qs ? `?${qs}` : ''}`);
}

export function getProduct(id: string) {
  return request<Product>(`/products/${id}`);
}

export function createProduct(data: {
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images?: string[];
  isbn?: string;
}) {
  return request<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateProduct(id: string, data: Partial<Product>) {
  return request<Product>(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

// Transactions
export interface Transaction {
  id: string;
  productId: string;
  product?: Product;
  buyerId: string;
  buyer?: AuthUser;
  sellerId: string;
  seller?: AuthUser;
  amount: number;
  status: string;
  meetingLocation?: string;
  meetingTime?: string;
  escrowId?: string;
  buyerNote?: string;
  sellerNote?: string;
  createdAt: string;
  updatedAt: string;
}

export function createTransaction(data: {
  productId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
}) {
  return request<Transaction>('/transactions', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function getTransaction(id: string) {
  return request<Transaction>(`/transactions/${id}`);
}

export function escrowPayment(id: string) {
  return request<Transaction>(`/transactions/${id}/escrow`, {
    method: 'PATCH',
  });
}

export function scheduleMeeting(
  id: string,
  data: { meetingLocation: string; meetingTime: string },
) {
  return request<Transaction>(`/transactions/${id}/schedule`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export function completeTransaction(id: string) {
  return request<Transaction>(`/transactions/${id}/complete`, {
    method: 'PATCH',
  });
}

export function cancelTransaction(id: string) {
  return request<Transaction>(`/transactions/${id}/cancel`, {
    method: 'PATCH',
  });
}

// Chat (REST helpers for room management)
export function getMyTransactions(type: 'buyer' | 'seller') {
  return request<Transaction[]>(`/transactions?role=${type}`);
}
