import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useSalonData } from '../hooks/useSalonData';

const Gallery = () => {
  const { gallery } = useSalonData();

  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Visual Journey</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-tight">
              OUR GALLERY
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs text-sm mt-6 md:mt-0">
            A glimpse into the artistry and atmosphere of IBRAHIM & GUY'S.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {gallery.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group overflow-hidden aspect-square bg-gray-900"
            >
              <img 
                src={item.url} 
                alt={`Gallery ${index}`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                {item.type === 'video' && (
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <Play fill="white" size={24} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
