import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Calendar, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Check, 
  X, 
  Trash2,
  TrendingUp,
  Users,
  Scissors,
  Plus,
  Edit2,
  Upload,
  Save,
  Clock,
  MapPin,
  Phone,
  FileText,
  User
} from 'lucide-react';
import { useBookings } from '../hooks/useBookings';
import { useSalonData } from '../hooks/useSalonData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Login from './Login';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings');
  const { bookings, updateBookingStatus, deleteBooking } = useBookings();
  const { 
    services, addService, editService, deleteService,
    gallery, addGalleryItem, deleteGalleryItem,
    salonInfo, updateSalonInfo,
    blogPosts, addBlogPost, editBlogPost, deleteBlogPost
  } = useSalonData();

  // Form States
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  const [serviceForm, setServiceForm] = useState({ name: '', price: 0, duration: 30, category: 'haircut', description: '' });

  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [galleryUrl, setGalleryUrl] = useState('');

  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [blogForm, setBlogForm] = useState({ title: '', excerpt: '', content: '', mediaUrl: '', mediaType: 'image' as const, author: '' });

  const [infoForm, setInfoForm] = useState(salonInfo);

  useEffect(() => {
    const auth = localStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    setInfoForm(salonInfo);
  }, [salonInfo]);

  const handleLogin = (password: string) => {
    if (password === 'admin123') {
      setIsLoggedIn(true);
      localStorage.setItem('admin_auth', 'true');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('admin_auth');
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingService) {
      editService(editingService.id, serviceForm);
      toast.success('Service updated');
    } else {
      addService(serviceForm);
      toast.success('Service added');
    }
    setIsServiceModalOpen(false);
    setEditingService(null);
    setServiceForm({ name: '', price: 0, duration: 30, category: 'haircut', description: '' });
  };

  const handleGallerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (galleryUrl) {
      addGalleryItem(galleryUrl);
      toast.success('Image added to gallery');
      setGalleryUrl('');
      setIsGalleryModalOpen(false);
    }
  };

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSalonInfo(infoForm);
    toast.success('Salon information updated');
  };

  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      editBlogPost(editingPost.id, blogForm);
      toast.success('Blog post updated');
    } else {
      addBlogPost(blogForm);
      toast.success('Blog post added');
    }
    setIsBlogModalOpen(false);
    setEditingPost(null);
    setBlogForm({ title: '', excerpt: '', content: '', mediaUrl: '', mediaType: 'image', author: '' });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: <Calendar size={20} />, color: 'bg-blue-500/10 text-blue-500' },
    { label: 'Pending', value: bookings.filter(b => b.status === 'pending').length, icon: <TrendingUp size={20} />, color: 'bg-yellow-500/10 text-yellow-500' },
    { label: 'Approved', value: bookings.filter(b => b.status === 'approved').length, icon: <Check size={20} />, color: 'bg-green-500/10 text-green-500' },
    { label: 'Services', value: services.length, icon: <Scissors size={20} />, color: 'bg-purple-500/10 text-purple-500' },
  ];

  const chartData = [
    { name: 'Mon', bookings: 12 },
    { name: 'Tue', bookings: 19 },
    { name: 'Wed', bookings: 15 },
    { name: 'Thu', bookings: 22 },
    { name: 'Fri', bookings: 30 },
    { name: 'Sat', bookings: 45 },
    { name: 'Sun', bookings: 38 },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-white/5 flex flex-col fixed h-full">
        <div className="p-8">
          <h1 className="text-xl font-bold text-white tracking-tighter">
            ADMIN <span className="text-[#D4AF37]">PANEL</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'bookings', label: 'Bookings', icon: <Calendar size={18} /> },
            { id: 'services', label: 'Services', icon: <Scissors size={18} /> },
            { id: 'gallery', label: 'Gallery', icon: <ImageIcon size={18} /> },
            { id: 'blog', label: 'Blog', icon: <FileText size={18} /> },
            { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-[#D4AF37] text-black' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 overflow-y-auto p-10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-white tracking-tight capitalize">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm">Welcome back, Admin</span>
            <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-black font-bold">A</div>
          </div>
        </div>

        {activeTab === 'bookings' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-xl">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                    {stat.icon}
                  </div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-1">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-white/5 border border-white/5 p-8 rounded-xl">
              <h4 className="text-white font-bold mb-6">Booking Trends</h4>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '8px' }}
                      itemStyle={{ color: '#D4AF37' }}
                    />
                    <Bar dataKey="bookings" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white/5 border border-white/5 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest font-bold">
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Date & Time</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="text-sm text-gray-300 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">{booking.customerName}</div>
                        <div className="text-xs text-gray-500">{booking.customerPhone}</div>
                      </td>
                      <td className="px-6 py-4">
                        {services.find(s => s.id === booking.serviceId)?.name || 'Unknown Service'}
                      </td>
                      <td className="px-6 py-4">
                        <div>{booking.date}</div>
                        <div className="text-xs text-gray-500">{booking.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest ${
                          booking.status === 'approved' ? 'bg-green-500/10 text-green-500' :
                          booking.status === 'rejected' ? 'bg-red-500/10 text-red-500' :
                          'bg-yellow-500/10 text-yellow-500'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {booking.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => updateBookingStatus(booking.id, 'approved')}
                                className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-all"
                              >
                                <Check size={16} />
                              </button>
                              <button 
                                onClick={() => updateBookingStatus(booking.id, 'rejected')}
                                className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                              >
                                <X size={16} />
                              </button>
                            </>
                          )}
                          <button 
                            onClick={() => deleteBooking(booking.id)}
                            className="p-2 bg-white/5 text-gray-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bookings.length === 0 && (
                <div className="p-20 text-center text-gray-500">
                  <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                  <p>No bookings found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Manage Services</h3>
              <button 
                onClick={() => {
                  setEditingService(null);
                  setServiceForm({ name: '', price: 0, duration: 30, category: 'haircut', description: '' });
                  setIsServiceModalOpen(true);
                }}
                className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-white transition-all"
              >
                <Plus size={18} /> Add Service
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <div key={service.id} className="bg-white/5 border border-white/5 p-6 rounded-xl group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center">
                      <Scissors size={20} />
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => {
                          setEditingService(service);
                          setServiceForm({ ...service });
                          setIsServiceModalOpen(true);
                        }}
                        className="p-2 bg-white/5 text-gray-400 hover:text-[#D4AF37] rounded-lg"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => {
                          if(confirm('Are you sure you want to delete this service?')) {
                            deleteService(service.id);
                            toast.success('Service deleted');
                          }
                        }}
                        className="p-2 bg-white/5 text-gray-400 hover:text-red-500 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-white font-bold mb-1">{service.name}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">{service.category}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-[#D4AF37] font-bold">৳{service.price}</span>
                    <span className="text-gray-500 text-xs">{service.duration} MIN</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Gallery Management</h3>
              <button 
                onClick={() => setIsGalleryModalOpen(true)}
                className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-white transition-all"
              >
                <Plus size={18} /> Add Image
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {gallery.map(item => (
                <div key={item.id} className="relative group aspect-square rounded-xl overflow-hidden border border-white/5 bg-white/5">
                  <img src={item.url} alt="Gallery" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={() => {
                        if(confirm('Delete this image?')) {
                          deleteGalleryItem(item.id);
                          toast.success('Image removed');
                        }
                      }}
                      className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Blog Management</h3>
              <button 
                onClick={() => {
                  setEditingPost(null);
                  setBlogForm({ title: '', excerpt: '', content: '', mediaUrl: '', mediaType: 'image', author: '' });
                  setIsBlogModalOpen(true);
                }}
                className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-white transition-all"
              >
                <Plus size={18} /> New Post
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.map(post => (
                <div key={post.id} className="bg-white/5 border border-white/5 rounded-xl overflow-hidden group">
                  <div className="aspect-video relative">
                    <img src={post.mediaUrl} alt={post.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button 
                        onClick={() => {
                          setEditingPost(post);
                          setBlogForm({ ...post });
                          setIsBlogModalOpen(true);
                        }}
                        className="w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          if(confirm('Delete this post?')) {
                            deleteBlogPost(post.id);
                            toast.success('Post deleted');
                          }
                        }}
                        className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[#D4AF37] text-[10px] uppercase tracking-widest font-bold mb-2">
                      <Calendar size={12} /> {post.date}
                      <span className="mx-2">•</span>
                      <User size={12} /> {post.author}
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">{post.title}</h4>
                    <p className="text-gray-500 text-sm line-clamp-2">{post.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <div className="bg-white/5 border border-white/5 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-8">Salon Information</h3>
              <form onSubmit={handleInfoSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Salon Logo</label>
                    <div className="flex flex-col gap-4">
                      <div className="w-20 h-20 rounded-full bg-white border-2 border-[#D4AF37] overflow-hidden flex items-center justify-center">
                        <img src={infoForm.logoUrl} alt="Logo Preview" className="w-full h-full object-contain" />
                      </div>
                      <label className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer">
                        <Upload size={14} /> Upload Logo
                        <input type="file" className="hidden" accept="image/*" onChange={e => handleImageUpload(e, (url) => setInfoForm({...infoForm, logoUrl: url}))} />
                      </label>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Main Hero Photo</label>
                    <div className="flex flex-col gap-4">
                      <div className="aspect-video rounded-lg bg-white/5 border border-white/10 overflow-hidden">
                        <img src={infoForm.mainPhotoUrl} alt="Hero Preview" className="w-full h-full object-cover" />
                      </div>
                      <label className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer">
                        <Upload size={14} /> Upload Photo
                        <input type="file" className="hidden" accept="image/*" onChange={e => handleImageUpload(e, (url) => setInfoForm({...infoForm, mainPhotoUrl: url}))} />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Salon Name</label>
                  <input 
                    type="text" 
                    value={infoForm.name}
                    onChange={e => setInfoForm({...infoForm, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Address</label>
                  <textarea 
                    rows={3}
                    value={infoForm.address}
                    onChange={e => setInfoForm({...infoForm, address: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Phone</label>
                    <input 
                      type="text" 
                      value={infoForm.phone}
                      onChange={e => setInfoForm({...infoForm, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Location (City)</label>
                    <input 
                      type="text" 
                      value={infoForm.location}
                      onChange={e => setInfoForm({...infoForm, location: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Opening Time</label>
                    <input 
                      type="time" 
                      value={infoForm.openingHours.open}
                      onChange={e => setInfoForm({...infoForm, openingHours: {...infoForm.openingHours, open: e.target.value}})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Closing Time</label>
                    <input 
                      type="time" 
                      value={infoForm.openingHours.close}
                      onChange={e => setInfoForm({...infoForm, openingHours: {...infoForm.openingHours, close: e.target.value}})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-black py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-white transition-all"
                >
                  <Save size={18} /> Save Changes
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Service Modal */}
      <AnimatePresence>
        {isServiceModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsServiceModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative bg-[#1a1a1a] border border-white/10 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-[#D4AF37] p-6 flex justify-between items-center">
                <h3 className="text-black font-bold uppercase tracking-widest">{editingService ? 'Edit Service' : 'Add New Service'}</h3>
                <button onClick={() => setIsServiceModalOpen(false)} className="text-black hover:bg-black/10 p-1 rounded-full"><X size={24} /></button>
              </div>
              <form onSubmit={handleServiceSubmit} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Service Name</label>
                  <input required type="text" value={serviceForm.name} onChange={e => setServiceForm({...serviceForm, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="e.g. Skin Fade" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Price (৳)</label>
                    <input required type="number" value={serviceForm.price} onChange={e => setServiceForm({...serviceForm, price: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Duration (Min)</label>
                    <input required type="number" value={serviceForm.duration} onChange={e => setServiceForm({...serviceForm, duration: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Category</label>
                  <select value={serviceForm.category} onChange={e => setServiceForm({...serviceForm, category: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] appearance-none">
                    <option value="haircut" className="bg-[#1a1a1a]">Haircut</option>
                    <option value="beard" className="bg-[#1a1a1a]">Beard</option>
                    <option value="facial" className="bg-[#1a1a1a]">Facial</option>
                    <option value="grooming-package" className="bg-[#1a1a1a]">Package</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-[#D4AF37] text-black py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-white transition-all">{editingService ? 'Update Service' : 'Create Service'}</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Gallery Modal */}
      <AnimatePresence>
        {isGalleryModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsGalleryModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative bg-[#1a1a1a] border border-white/10 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-[#D4AF37] p-6 flex justify-between items-center">
                <h3 className="text-black font-bold uppercase tracking-widest">Add Gallery Image</h3>
                <button onClick={() => setIsGalleryModalOpen(false)} className="text-black hover:bg-black/10 p-1 rounded-full"><X size={24} /></button>
              </div>
              <form onSubmit={handleGallerySubmit} className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Image URL</label>
                    <input type="text" value={galleryUrl} onChange={e => setGalleryUrl(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="https://images.unsplash.com/..." />
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                    <div className="relative flex justify-center text-xs uppercase tracking-widest"><span className="bg-[#1a1a1a] px-2 text-gray-600">Or Upload</span></div>
                  </div>
                  <div className="flex justify-center">
                    <label className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-white/10 rounded-xl p-8 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all cursor-pointer">
                      <Upload className="text-gray-500" />
                      <span className="text-xs text-gray-500 uppercase tracking-widest">Choose File</span>
                      <input type="file" className="hidden" accept="image/*" onChange={e => handleImageUpload(e, setGalleryUrl)} />
                    </label>
                  </div>
                </div>
                {galleryUrl && (
                  <div className="aspect-video rounded-lg overflow-hidden border border-white/10">
                    <img src={galleryUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <button type="submit" disabled={!galleryUrl} className="w-full bg-[#D4AF37] text-black py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-white transition-all disabled:opacity-50">Add to Gallery</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Blog Modal */}
      <AnimatePresence>
        {isBlogModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsBlogModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative bg-[#1a1a1a] border border-white/10 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-[#D4AF37] p-6 flex justify-between items-center">
                <h3 className="text-black font-bold uppercase tracking-widest">{editingPost ? 'Edit Post' : 'New Blog Post'}</h3>
                <button onClick={() => setIsBlogModalOpen(false)} className="text-black hover:bg-black/10 p-1 rounded-full"><X size={24} /></button>
              </div>
              <form onSubmit={handleBlogSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Title</label>
                    <input required type="text" value={blogForm.title} onChange={e => setBlogForm({...blogForm, title: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="Post Title" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Author</label>
                    <input required type="text" value={blogForm.author} onChange={e => setBlogForm({...blogForm, author: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="Author Name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Excerpt</label>
                  <input required type="text" value={blogForm.excerpt} onChange={e => setBlogForm({...blogForm, excerpt: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="Short summary..." />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Content</label>
                  <textarea required rows={6} value={blogForm.content} onChange={e => setBlogForm({...blogForm, content: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="Write your post here..." />
                </div>

                <div className="space-y-4">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold">Media URL</label>
                  <div className="flex gap-4">
                    <input type="text" value={blogForm.mediaUrl} onChange={e => setBlogForm({...blogForm, mediaUrl: e.target.value})} className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" placeholder="https://..." />
                    <label className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer">
                      <Upload size={14} /> Upload
                      <input type="file" className="hidden" accept="image/*" onChange={e => handleImageUpload(e, (url) => setBlogForm({...blogForm, mediaUrl: url}))} />
                    </label>
                  </div>
                  {blogForm.mediaUrl && (
                    <div className="aspect-video rounded-lg overflow-hidden border border-white/10">
                      <img src={blogForm.mediaUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <button type="submit" className="w-full bg-[#D4AF37] text-black py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-white transition-all">{editingPost ? 'Update Post' : 'Publish Post'}</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
