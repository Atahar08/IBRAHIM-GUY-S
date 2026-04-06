import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Zap, Shield, Sparkles } from 'lucide-react';
import { useSalonData } from '../hooks/useSalonData';

const Services = () => {
  const { services } = useSalonData();
  const categories = [
    { name: 'Haircut', icon: <Scissors size={24} />, category: 'haircut' },
    { name: 'Beard', icon: <Zap size={24} />, category: 'beard' },
    { name: 'Facial', icon: <Sparkles size={24} />, category: 'facial' },
    { name: 'Packages', icon: <Shield size={24} />, category: 'grooming-package' },
  ];

  return (
    <section id="services" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-tight">
            PREMIUM SERVICES
          </h2>
          <div className="h-[2px] w-24 bg-[#D4AF37] mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 border border-white/5 hover:border-[#D4AF37]/30 bg-white/5 backdrop-blur-sm transition-all duration-500 rounded-sm"
            >
              <div className="text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform duration-500">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">{cat.name}</h3>
              
              <ul className="space-y-4">
                {services.filter(s => s.category === cat.category).map(service => (
                  <li key={service.id} className="flex justify-between items-start border-b border-white/5 pb-4 last:border-0">
                    <div>
                      <h4 className="text-sm font-medium text-gray-300">{service.name}</h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{service.duration} MIN</p>
                    </div>
                    <span className="text-[#D4AF37] font-bold text-sm">৳{service.price}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-500 text-sm italic mb-10 max-w-xl mx-auto">
            * All services include a consultation and premium grooming products. 
            Prices are subject to change based on specific requirements.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border border-[#D4AF37] text-[#D4AF37] px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-[#D4AF37] hover:text-black transition-all"
          >
            View Full Price List
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Services;
