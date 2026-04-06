import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const Reviews = () => {
  const reviews = [
    { name: 'Adnan Sami', rating: 5, comment: 'Best barbershop in Chittagong. The attention to detail is amazing.', date: '2 days ago' },
    { name: 'Tanvir Ahmed', rating: 5, comment: 'Premium experience. Loved the facial and the haircut.', date: '1 week ago' },
    { name: 'Rahat Khan', rating: 4, comment: 'Very professional staff. A bit pricey but worth every taka.', date: '2 weeks ago' },
  ];

  const ratingData = [
    { name: '5 Stars', count: 120, color: '#D4AF37' },
    { name: '4 Stars', count: 45, color: '#D4AF37' },
    { name: '3 Stars', count: 10, color: '#D4AF37' },
    { name: '2 Stars', count: 2, color: '#D4AF37' },
    { name: '1 Star', count: 1, color: '#D4AF37' },
  ];

  return (
    <section id="reviews" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-tight mb-12">
              WHAT OUR <br /> CLIENTS SAY
            </h2>

            <div className="space-y-8">
              {reviews.map((review, index) => (
                <div key={index} className="bg-white/5 p-8 rounded-sm border-l-2 border-[#D4AF37]">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-700'} />
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.comment}"</p>
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold tracking-widest text-sm uppercase">{review.name}</span>
                    <span className="text-gray-600 text-xs uppercase tracking-widest">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-10 rounded-sm border border-white/5"
          >
            <div className="text-center mb-10">
              <h3 className="text-5xl font-bold text-white mb-2">4.9</h3>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-[#D4AF37] fill-[#D4AF37]" />)}
              </div>
              <p className="text-gray-500 uppercase tracking-[0.2em] text-xs">Based on 178 reviews</p>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratingData} layout="vertical" margin={{ left: 0, right: 30 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} width={80} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '4px', color: '#fff' }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {ratingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <button className="w-full mt-10 border border-white/10 text-white py-4 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Write a Review
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
