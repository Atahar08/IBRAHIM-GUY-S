import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import { useSalonData } from '../hooks/useSalonData';
import { LOGO_URL } from '../constants';

const Header = ({ onOpenBooking }: { onOpenBooking: () => void }) => {
  const { salonInfo } = useSalonData();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSalonOpen, setIsSalonOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const checkOpenStatus = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTime = currentHour + currentMinute / 60;
      
      const [openHour, openMinute] = salonInfo.openingHours.open.split(':').map(Number);
      const [closeHour, closeMinute] = salonInfo.openingHours.close.split(':').map(Number);
      
      const openTime = openHour + openMinute / 60;
      const closeTime = closeHour + closeMinute / 60;
      
      setIsSalonOpen(currentTime >= openTime && currentTime < closeTime);
    };
    
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, [salonInfo]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Blog', href: '#blog' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-white flex items-center justify-center">
              <img 
                src={salonInfo.logoUrl} 
                alt={`${salonInfo.name} Logo`} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-white tracking-tighter">
                {salonInfo.name.split(' - ')[0]}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-2 h-2 rounded-full ${isSalonOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
                  {isSalonOpen ? 'Open Now' : 'Closed'}
                </span>
              </div>
            </div>
          </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-[#D4AF37] transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenBooking}
            className="bg-[#D4AF37] text-black px-6 py-2 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-t border-gray-800 absolute top-full left-0 w-full py-8 px-6 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-[#D4AF37] transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              setIsOpen(false);
              onOpenBooking();
            }}
            className="bg-[#D4AF37] text-black px-6 py-4 rounded-sm text-sm font-bold uppercase tracking-widest"
          >
            Book Now
          </button>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
