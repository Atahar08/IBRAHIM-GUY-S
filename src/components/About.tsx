import React from 'react';
import { motion } from 'framer-motion';
import { useSalonData } from '../hooks/useSalonData';

const About = () => {
  const { salonInfo } = useSalonData();
  
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 border-2 border-[#D4AF37] p-4">
              <img 
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
                alt="Barber at work" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#D4AF37]/10 -z-0 blur-3xl"></div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#D4AF37]/5 -z-0 blur-3xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter leading-tight">
              AUTHENTIC <br /> BARBERSHOP <br /> EXPERIENCE
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light italic">
              "IBRAHIM & GUY'S Men's Grooming Salon provides an authentic barbershop experience in a modern, upscale, and unpretentious environment."
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              Our focus is on delivering consistent, exceptional service, and providing guests an escape from their busy lives. We believe you deserve to have a space of your own, so sit back and enjoy the comforts of an old-school barbershop with a modern twist. Our stylists and barbers are skilled in classic and current techniques to give you the look you want.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">100%</h4>
                <p className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold">Satisfaction</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">10+</h4>
                <p className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold">Expert Barbers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
