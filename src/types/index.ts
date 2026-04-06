export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: 'haircut' | 'beard' | 'facial' | 'grooming-package';
}

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  date: string;
  time: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  date: string;
  author: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  caption?: string;
}

export interface SalonInfo {
  name: string;
  location: string;
  address: string;
  phone: string;
  logoUrl: string;
  mainPhotoUrl: string;
  openingHours: {
    open: string;
    close: string;
  };
}
