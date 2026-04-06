import { useState, useEffect } from 'react';
import { Service, SalonInfo, GalleryItem, Post } from '../types';
import { SERVICES as INITIAL_SERVICES, SALON_INFO as INITIAL_INFO, INITIAL_POSTS } from '../constants';

const INITIAL_GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop', type: 'image' },
  { id: '2', url: 'https://images.unsplash.com/photo-1621605815841-2dddb7a69e3d?q=80&w=2070&auto=format&fit=crop', type: 'image' },
  { id: '3', url: 'https://images.unsplash.com/photo-1512690196252-741d2fd36ad0?q=80&w=2070&auto=format&fit=crop', type: 'image' },
  { id: '4', url: 'https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=2070&auto=format&fit=crop', type: 'image' },
  { id: '5', url: 'https://images.unsplash.com/photo-1622286332618-f28020ee7158?q=80&w=2070&auto=format&fit=crop', type: 'image' },
  { id: '6', url: 'https://images.unsplash.com/photo-1593702295094-28259739702d?q=80&w=2070&auto=format&fit=crop', type: 'image' },
];

export const useSalonData = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [salonInfo, setSalonInfo] = useState<SalonInfo>(INITIAL_INFO);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [blogPosts, setBlogPosts] = useState<Post[]>([]);

  useEffect(() => {
    const savedServices = localStorage.getItem('salon_services');
    const savedInfo = localStorage.getItem('salon_info');
    const savedGallery = localStorage.getItem('salon_gallery');
    const savedBlog = localStorage.getItem('salon_blog');

    setServices(savedServices ? JSON.parse(savedServices) : INITIAL_SERVICES);
    setSalonInfo(savedInfo ? JSON.parse(savedInfo) : INITIAL_INFO);
    setGallery(savedGallery ? JSON.parse(savedGallery) : INITIAL_GALLERY);
    setBlogPosts(savedBlog ? JSON.parse(savedBlog) : INITIAL_POSTS);
  }, []);

  const updateServices = (newServices: Service[]) => {
    setServices(newServices);
    localStorage.setItem('salon_services', JSON.stringify(newServices));
  };

  const updateSalonInfo = (newInfo: SalonInfo) => {
    setSalonInfo(newInfo);
    localStorage.setItem('salon_info', JSON.stringify(newInfo));
  };

  const updateGallery = (newGallery: GalleryItem[]) => {
    setGallery(newGallery);
    localStorage.setItem('salon_gallery', JSON.stringify(newGallery));
  };

  const updateBlogPosts = (newPosts: Post[]) => {
    setBlogPosts(newPosts);
    localStorage.setItem('salon_blog', JSON.stringify(newPosts));
  };

  // Service Actions
  const addService = (service: Omit<Service, 'id'>) => {
    const newService = { ...service, id: Math.random().toString(36).substr(2, 9) };
    updateServices([...services, newService]);
  };

  const editService = (id: string, updatedService: Partial<Service>) => {
    updateServices(services.map(s => s.id === id ? { ...s, ...updatedService } : s));
  };

  const deleteService = (id: string) => {
    updateServices(services.filter(s => s.id !== id));
  };

  // Gallery Actions
  const addGalleryItem = (url: string, type: 'image' | 'video' = 'image') => {
    const newItem = { id: Math.random().toString(36).substr(2, 9), url, type };
    updateGallery([...gallery, newItem]);
  };

  const deleteGalleryItem = (id: string) => {
    updateGallery(gallery.filter(item => item.id !== id));
  };

  // Blog Actions
  const addBlogPost = (post: Omit<Post, 'id' | 'date'>) => {
    const newPost = { 
      ...post, 
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0]
    };
    updateBlogPosts([...blogPosts, newPost]);
  };

  const editBlogPost = (id: string, updatedPost: Partial<Post>) => {
    updateBlogPosts(blogPosts.map(p => p.id === id ? { ...p, ...updatedPost } : p));
  };

  const deleteBlogPost = (id: string) => {
    updateBlogPosts(blogPosts.filter(p => p.id !== id));
  };

  return {
    services,
    salonInfo,
    gallery,
    blogPosts,
    addService,
    editService,
    deleteService,
    updateSalonInfo,
    addGalleryItem,
    deleteGalleryItem,
    addBlogPost,
    editBlogPost,
    deleteBlogPost
  };
};
