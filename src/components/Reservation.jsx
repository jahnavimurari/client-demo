import React from 'react';
import { motion } from 'framer-motion';

const Reservation = () => {
  return (
    <section id="reservation" className="py-24 px-10 marble-bg relative">
      <div className="max-w-4xl mx-auto glass-card rounded-[40px] p-12 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-display font-bold mb-4">Book Your Table</h2>
          <p className="text-gray-600">Join us for an unforgettable culinary journey.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Full Name</label>
            <input 
              type="text" 
              placeholder="Your Name"
              className="bg-white/50 border-b-2 border-gray-200 py-3 px-4 focus:border-brand-orange outline-none transition-colors"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
            <input 
              type="tel" 
              placeholder="+91 00000 00000"
              className="bg-white/50 border-b-2 border-gray-200 py-3 px-4 focus:border-brand-orange outline-none transition-colors"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Guests</label>
            <select className="bg-white/50 border-b-2 border-gray-200 py-3 px-4 focus:border-brand-orange outline-none transition-colors">
              <option>2 Persons</option>
              <option>4 Persons</option>
              <option>6+ Persons</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Date & Time</label>
            <input 
              type="datetime-local" 
              className="bg-white/50 border-b-2 border-gray-200 py-3 px-4 focus:border-brand-orange outline-none transition-colors"
            />
          </div>
          
          <div className="md:col-span-2 mt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-brand-orange text-white py-5 rounded-2xl font-bold text-xl shadow-lg shadow-brand-orange/30 hover:bg-brand-black transition-all"
            >
              Confirm Reservation
            </motion.button>
          </div>
        </form>
      </div>

      {/* Floating ingredients around the form */}
      <motion.img 
        animate={{ y: [0, 40, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        src="/assets/floating_spices_set.png" 
        className="absolute top-20 right-20 w-24 opacity-40 blur-[1px]"
      />
    </section>
  );
};

export default Reservation;
