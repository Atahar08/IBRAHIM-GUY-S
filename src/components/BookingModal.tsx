import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Phone, Scissors } from 'lucide-react';
import { useBookings } from '../hooks/useBookings';
import { useSalonData } from '../hooks/useSalonData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const { addBooking } = useBookings();
  const { services } = useSalonData();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    serviceId: services[0]?.id || '',
    date: '',
    time: '',
  });

  useEffect(() => {
    if (services.length > 0 && !formData.serviceId) {
      setFormData(prev => ({ ...prev, serviceId: services[0].id }));
    }
  }, [services]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBooking(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-[#1a1a1a] border border-white/10 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="bg-[#D4AF37] p-6 flex justify-between items-center">
              <h3 className="text-black font-bold text-xl uppercase tracking-widest">Book Appointment</h3>
              <button onClick={onClose} className="text-black hover:bg-black/10 p-1 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
                  <User size={14} /> Full Name
                </label>
                <input 
                  required
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
                  <Phone size={14} /> Phone Number
                </label>
                <input 
                  required
                  type="tel"
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  placeholder="01810-050008"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
                  <Scissors size={14} /> Service
                </label>
                <select 
                  value={formData.serviceId}
                  onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
                >
                  {services.map(s => (
                    <option key={s.id} value={s.id} className="bg-[#1a1a1a]">{s.name} - ৳{s.price}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
                    <Calendar size={14} /> Date
                  </label>
                  <input 
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
                    <Clock size={14} /> Time
                  </label>
                  <input 
                    required
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white transition-all mt-4"
              >
                Confirm Booking
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
