import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Star, ChevronDown } from 'lucide-react';
import { useSalonData } from '../hooks/useSalonData';
import { LOGO_URL } from '../constants';

const Hero = ({ onOpenBooking }: { onOpenBooking: () => void }) => {
  const { salonInfo } = useSalonData();
  
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={salonInfo.mainPhotoUrl} 
          alt="Barbershop Background" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#D4AF37] bg-white p-2 mb-10 shadow-2xl overflow-hidden flex items-center justify-center"
          >
            <img 
              src={salonInfo.logoUrl} 
              alt={`${salonInfo.name} Logo`} 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold">ESTABLISHED 2023</span>
            <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
          </div>

          <h2 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tighter leading-tight">
            ELEVATE YOUR <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F5E6AD]">GROOMING</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg md:text-xl font-light leading-relaxed">
            Experience the perfect blend of classic barbershop traditions and modern luxury styling in the heart of Chittagong.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenBooking}
              className="bg-[#D4AF37] text-black px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white transition-all shadow-2xl shadow-[#D4AF37]/20"
            >
              Book Appointment
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Our Services
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll Down</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
};

export default Hero;
