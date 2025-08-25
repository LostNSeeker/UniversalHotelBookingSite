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
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  full_name: string;
  password: string;
}

export interface BookingData {
  room_id: number;
  check_in_date: string;
  check_out_date: string;
  guests: number;
  special_requests?: string;
  total_price: number;
}

export interface ExperienceData {
  experience_type: string;
  experience_name: string;
  date: string;
  time?: string;
  guests: number;
  special_requests?: string;
}

export interface OrderData {
  item_name: string;
  quantity: number;
  special_requests?: string;
  delivery_date: string;
  delivery_time?: string;
}

class ApiService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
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
  async register(data: RegisterData): Promise<User> {
    return this.request<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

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

  // Rooms
  async getRooms(): Promise<Room[]> {
    return this.request<Room[]>('/rooms');
  }

  async getRoom(roomId: number): Promise<Room> {
    return this.request<Room>(`/rooms/${roomId}`);
  }

  // Bookings
  async createBooking(data: BookingData): Promise<Booking> {
    return this.request<Booking>('/bookings', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUserBookings(): Promise<Booking[]> {
    return this.request<Booking[]>('/bookings');
  }

  async getBooking(bookingId: number): Promise<Booking> {
    return this.request<Booking>(`/bookings/${bookingId}`);
  }

  // Experiences
  async getExperiences(): Promise<Experience[]> {
    return this.request<Experience[]>('/experiences');
  }

  async bookExperience(data: ExperienceData): Promise<Experience> {
    return this.request<Experience>('/experiences', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUserExperiences(): Promise<Experience[]> {
    return this.request<Experience[]>('/experiences/user');
  }

  // Breakfast
  async getBreakfastMenu(): Promise<Breakfast[]> {
    return this.request<Breakfast[]>('/breakfast');
  }

  async orderBreakfast(data: OrderData): Promise<Order> {
    return this.request<Order>('/breakfast/order', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUserOrders(): Promise<Order[]> {
    return this.request<Order[]>('/orders');
  }

  // Health check
  async healthCheck(): Promise<{ status: string; message: string }> {
    return this.request<{ status: string; message: string }>('/health');
  }
}

export const apiService = new ApiService();
