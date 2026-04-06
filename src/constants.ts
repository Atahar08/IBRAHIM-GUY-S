import { Service, SalonInfo, Post } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Classic Haircut',
    description: 'A timeless haircut tailored to your style.',
    price: 500,
    duration: 45,
    category: 'haircut',
  },
  {
    id: '2',
    name: 'Beard Trim & Shape',
    description: 'Precision grooming for your beard.',
    price: 300,
    duration: 30,
    category: 'beard',
  },
  {
    id: '3',
    name: 'Luxury Facial',
    description: 'Deep cleansing and hydration for your skin.',
    price: 800,
    duration: 60,
    category: 'facial',
  },
  {
    id: '4',
    name: 'The Executive Package',
    description: 'Haircut, beard grooming, and a quick facial.',
    price: 1500,
    duration: 120,
    category: 'grooming-package',
  },
];

export const LOGO_URL = '/logo.png';

export const SALON_INFO: SalonInfo = {
  name: 'ইবরাহিম এন্ড গাইজ - দ্যা বেস্ট মেনস গ্রুমিং স্যালন',
  location: 'Chittagong, Bangladesh',
  address: 'IPL City Center (Lift 6th Floor), Above Bata Bazar, Golpahar Moor, Chittagong 4203',
  phone: '01810-050008',
  logoUrl: '/logo.png',
  mainPhotoUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop',
  openingHours: {
    open: '10:00',
    close: '22:00',
  },
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    title: 'The Art of the Perfect Fade',
    excerpt: 'Mastering the fade is a rite of passage for every barber. Here is how we do it.',
    content: 'The fade is more than just a haircut; it is a blend of precision and style. At Ibrahim & Guy\'s, we use a combination of clippers and shears to achieve a seamless transition from skin to hair. The key is in the wrist movement and the choice of guards...',
    mediaUrl: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop',
    mediaType: 'image',
    date: '2024-03-15',
    author: 'Ibrahim',
  },
  {
    id: '2',
    title: 'Why Beard Oil is Essential',
    excerpt: 'Keep your beard soft and your skin healthy with these tips.',
    content: 'Many men overlook the importance of skin health under their beard. Beard oil not only softens the hair but also moisturizes the skin, preventing itching and flaking. We recommend applying it daily after a shower for the best results...',
    mediaUrl: 'https://images.unsplash.com/photo-1621605815841-2dddb7a69e3d?q=80&w=2070&auto=format&fit=crop',
    mediaType: 'image',
    date: '2024-03-20',
    author: 'Guy',
  },
];

export const COLORS = {
  primary: '#D4AF37', // Gold
  secondary: '#1A1A1A', // Dark Gray/Black
  accent: '#FFFFFF', // White
};
