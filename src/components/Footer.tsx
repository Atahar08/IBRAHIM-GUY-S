import React from 'react';
import { Link } from 'react-router-dom';
import { useSalonData } from '../hooks/useSalonData';
import { LOGO_URL } from '../constants';

const Footer = () => {
  const { salonInfo } = useSalonData();
  
  return (
    <footer className="bg-black py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] bg-white overflow-hidden flex items-center justify-center">
                <img 
                  src={salonInfo.logoUrl} 
                  alt="Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tighter uppercase">
                {salonInfo.name.split(' - ')[0]}
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
              The ultimate grooming destination for the modern man in {salonInfo.location}. 
              We combine traditional techniques with contemporary luxury.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-500 hover:text-[#D4AF37] text-sm transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-[#D4AF37] text-sm transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-[#D4AF37] text-sm transition-colors">Services</a></li>
              <li><a href="#gallery" className="text-gray-500 hover:text-[#D4AF37] text-sm transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex justify-between text-sm">
                <span className="text-gray-500">Mon - Sun</span>
                <span className="text-gray-300">{salonInfo.openingHours.open} AM - {salonInfo.openingHours.close} PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest mb-4 md:mb-0">
            © 2024 IBRAHIM & GUY'S. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <Link to="/admin" className="text-gray-600 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors">Admin Panel</Link>
            <a href="#" className="text-gray-600 hover:text-white text-[10px] uppercase tracking-widest transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-white text-[10px] uppercase tracking-widest transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
