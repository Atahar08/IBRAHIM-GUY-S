import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { useSalonData } from '../hooks/useSalonData';

const Blog = () => {
  const { blogPosts } = useSalonData();

  if (blogPosts.length === 0) return null;

  return (
    <section id="blog" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold">LATEST NEWS</span>
            <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center tracking-tight">
            FROM THE <span className="text-[#D4AF37]">JOURNAL</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:border-[#D4AF37]/30 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                  src={post.mediaUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Barbering
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-4 text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-[#D4AF37]" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User size={12} className="text-[#D4AF37]" /> {post.author}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <button className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest group/btn">
                  Read More 
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
