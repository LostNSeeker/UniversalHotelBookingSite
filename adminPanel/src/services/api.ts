const API_BASE_URL = 'http://localhost:8000';

export interface User {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface Room {
  id: number;
  name: string;
  type: string;
  description?: string;
  size?: string;
  capacity?: number;
  price_per_night?: number;
  amenities?: string;
  features?: string;
  image_url?: string;
  is_available: boolean;
  created_at: string;
  updated_at?: string;
}

export interface Booking {
  id: number;
  user_id: number;
  room_id: number;
  check_in_date: string;
  check_out_date: string;
  guests: number;
  special_requests?: string;
  total_price: number;
  status: string;
  created_at: string;
  updated_at?: string;
  user?: User;
  room?: Room;
}

export interface Experience {
  id: number;
  user_id: number;
  experience_type: string;
  experience_name: string;
  date: string;
  time?: string;
  guests: number;
  special_requests?: string;
  status: string;
  created_at: string;
  updated_at?: string;
  user?: User;
}

export interface Breakfast {
  id: number;
  name: string;
  category: string;
  description?: string;
  price?: number;
  image_url?: string;
  is_available: boolean;
  created_at: string;
  updated_at?: string;
}

export interface Order {
  id: number;
  user_id: number;
  item_name: string;
  quantity: number;
  special_requests?: string;
  delivery_date: string;
  delivery_time?: string;
  status: string;
  created_at: string;
  updated_at?: string;
  user?: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RoomCreateData {
  name: string;
  type: string;
  description?: string;
  size?: string;
  capacity?: number;
  price_per_night?: number;
  amenities?: string;
  features?: string;
  image_url?: string;
  is_available?: boolean;
}

export interface BreakfastCreateData {
  name: string;
  category: string;
  description?: string;
  price?: number;
  image_url?: string;
  is_available?: boolean;
}

class AdminApiService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('admin_token', token);
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('admin_token');
    }
    return this.token;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('admin_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = this.getToken();

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(credentials: LoginCredentials): Promise<{ access_token: string; token_type: string }> {
    const response = await this.request<{ access_token: string; token_type: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    this.setToken(response.access_token);
    return response;
  }

  async getCurrentUser(): Promise<User> {
    return this.request<User>('/auth/me');
  }

  // Admin Dashboard Stats
  async getDashboardStats(): Promise<{
    total_users: number;
    total_bookings: number;
    total_rooms: number;
    total_revenue: number;
    recent_bookings: Booking[];
  }> {
    return this.request<{
      total_users: number;
      total_bookings: number;
      total_rooms: number;
      total_revenue: number;
      recent_bookings: Booking[];
    }>('/admin/dashboard');
  }

  // Users Management
  async getUsers(): Promise<User[]> {
    return this.request<User[]>('/admin/users');
  }

  async updateUserStatus(userId: number, isActive: boolean): Promise<User> {
    return this.request<User>(`/admin/users/${userId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ is_active: isActive }),
    });
  }

  // Rooms Management
  async getRooms(): Promise<Room[]> {
    return this.request<Room[]>('/admin/rooms');
  }

  async createRoom(data: RoomCreateData): Promise<Room> {
    return this.request<Room>('/admin/rooms', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateRoom(roomId: number, data: Partial<RoomCreateData>): Promise<Room> {
    return this.request<Room>(`/admin/rooms/${roomId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteRoom(roomId: number): Promise<void> {
    return this.request<void>(`/admin/rooms/${roomId}`, {
      method: 'DELETE',
    });
  }

  // Bookings Management
  async getBookings(): Promise<Booking[]> {
    return this.request<Booking[]>('/admin/bookings');
  }

  async getBooking(bookingId: number): Promise<Booking> {
    return this.request<Booking>(`/admin/bookings/${bookingId}`);
  }

  async updateBookingStatus(bookingId: number, status: string): Promise<Booking> {
    return this.request<Booking>(`/admin/bookings/${bookingId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  async createBooking(data: {
    user_id: number;
    room_id: number;
    check_in_date: string;
    check_out_date: string;
    guests: number;
    special_requests?: string;
    total_price: number;
  }): Promise<Booking> {
    return this.request<Booking>('/admin/bookings', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Experiences Management
  async getExperiences(): Promise<Experience[]> {
    return this.request<Experience[]>('/admin/experiences');
  }

  async updateExperienceStatus(experienceId: number, status: string): Promise<Experience> {
    return this.request<Experience>(`/admin/experiences/${experienceId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Breakfast Management
  async getBreakfastMenu(): Promise<Breakfast[]> {
    return this.request<Breakfast[]>('/admin/breakfast');
  }

  async createBreakfastItem(data: BreakfastCreateData): Promise<Breakfast> {
    return this.request<Breakfast>('/admin/breakfast', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateBreakfastItem(itemId: number, data: Partial<BreakfastCreateData>): Promise<Breakfast> {
    return this.request<Breakfast>(`/admin/breakfast/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteBreakfastItem(itemId: number): Promise<void> {
    return this.request<void>(`/admin/breakfast/${itemId}`, {
      method: 'DELETE',
    });
  }

  // Orders Management
  async getOrders(): Promise<Order[]> {
    return this.request<Order[]>('/admin/orders');
  }

  async updateOrderStatus(orderId: number, status: string): Promise<Order> {
    return this.request<Order>(`/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Health check
  async healthCheck(): Promise<{ status: string; message: string }> {
    return this.request<{ status: string; message: string }>('/health');
  }
}

export const adminApiService = new AdminApiService();
