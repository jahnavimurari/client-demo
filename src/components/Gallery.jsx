import React from 'react';
import { motion } from 'framer-motion';

const images = [
  '/videoframe_11284.png',
  '/videoframe_14656.png',
  '/videoframe_1744.png',
  '/videoframe_329.png',
  '/videoframe_37.png',
  '/videoframe_6462.png',
  '/videoframe_6657.png',
];

const Gallery = () => {
  return (
    <section className="py-24 px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-display font-bold mb-4">Food Gallery</h2>
          <p className="text-gray-500 uppercase tracking-widest text-sm">A Visual Feast of Our Signature Dishes</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-3xl group ${
                i === 0 || i === 3 ? 'md:row-span-2' : ''
              }`}
            >
              <img 
                src={img} 
                alt="Gallery Item" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl uppercase tracking-widest">View Dish</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
