import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-between px-10 pt-20 overflow-hidden marble-bg">
      <div className="z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-brand-orange font-semibold tracking-widest uppercase text-sm mb-4 block">
            Authentic Telangana Flavors
          </span>
          <h1 className="text-8xl font-display font-bold leading-tight mb-6">
            BONALU <br />
            <span className="text-brand-orange">KITCHEN</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-md">
            Experience the rich heritage of Hyderabad with a modern cinematic twist. Authentic flavors, served with elegance.
          </p>
          
          <div className="flex gap-6">
            <button className="bg-brand-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-black transition-all duration-300 flex items-center gap-2 group">
              Explore Menu <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-brand-black text-brand-black px-8 py-4 rounded-full font-semibold hover:bg-brand-black hover:text-white transition-all duration-300">
              Reserve Table
            </button>
          </div>
        </motion.div>
      </div>

      <div className="relative w-1/2 h-full flex items-center justify-center">
        {/* Main Rotating Plate */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="relative z-20 w-[600px] h-[600px]"
        >
          <img 
            src="/download.png" 
            alt="Signature Biryani"
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Floating Spices */}
        <motion.img
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 15, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          src="/assets/floating_spices_set.png"
          className="absolute top-20 right-10 w-32 anti-gravity-obj"
        />
        <motion.img
          animate={{ 
            y: [0, 30, 0],
            rotate: [0, -20, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          src="/assets/floating_spices_set.png"
          className="absolute bottom-20 left-0 w-24 anti-gravity-obj opacity-60 blur-[2px]"
        />
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-orange/5 to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
