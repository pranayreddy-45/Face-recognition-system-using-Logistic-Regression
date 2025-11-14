export interface Hotel {
  id: string;
  name: string;
  location: string;
  description: string;
  rating: number;
  price: number;
  currency: string;
  images: string[];
  amenities: string[];
  reviews: Review[];
  rooms: Room[];
  featured?: boolean;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  images: string[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  userId: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  dateCreated: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  bookings: string[];
}

export interface SearchFilters {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  minPrice?: number;
  maxPrice?: number;
  amenities?: string[];
  rating?: number;
}