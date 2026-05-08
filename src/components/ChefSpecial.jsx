import React from 'react';
import { motion } from 'framer-motion';

const ChefSpecial = () => {
  return (
    <section id="experience" className="py-24 bg-brand-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-6 block"
            >
              Chef Recommended
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-6xl font-display font-bold mb-8 leading-tight"
            >
              The Royal <br />
              Nawabi Platter
            </motion.h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              A curated selection of our finest kebabs, biryani, and artisanal desserts, prepared using traditional techniques passed down through generations.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center font-bold text-2xl italic">B</div>
              <div>
                <p className="font-bold">Chef Mohammed Ali</p>
                <p className="text-sm text-gray-500">Executive Chef, Bonalu Kitchen</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative z-20"
            >
              <img 
                src="/assets/hyderabadi_biryani_hero.png" 
                alt="Chef Special"
                className="w-full h-auto drop-shadow-[0_35px_35px_rgba(255,107,0,0.3)]"
              />
              <div className="absolute -top-10 -right-10 bg-brand-orange p-6 rounded-2xl rotate-12 shadow-xl">
                <p className="font-bold text-2xl">Signature</p>
                <p className="text-xs uppercase tracking-widest">Since 1995</p>
              </div>
            </motion.div>
            
            {/* Floating spice particles */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                  rotate: 360
                }}
                transition={{ 
                  duration: 5 + i, 
                  repeat: Infinity, 
                  delay: i * 0.5 
                }}
                className="absolute w-4 h-4 bg-brand-orange/30 rounded-full blur-sm"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSpecial;
