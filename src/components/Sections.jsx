import React from 'react';
import { motion } from 'framer-motion';

export const Reviews = () => (
  <section className="py-24 bg-brand-beige overflow-hidden">
    <div className="max-w-7xl mx-auto px-10">
      <h2 className="text-5xl font-display font-bold text-center mb-16">What Our Guests Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: "Ananya Rao", review: "The best Biryani I've had in years. The spices are perfectly balanced and the atmosphere is just magical.", rating: 5 },
          { name: "Vikram Reddy", review: "A truly cinematic experience. From the moment you walk in, you feel like royalty. The Bonalu Specials are a must-try.", rating: 5 },
          { name: "Sanjay Kumar", review: "Authentic flavors with a very modern presentation. The service is impeccable. Highly recommended for family dinners.", rating: 4 }
        ].map((rev, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="glass-card p-8 rounded-[30px] border-white"
          >
            <div className="flex gap-1 text-brand-orange mb-4">
              {[...Array(rev.rating)].map((_, i) => <span key={i}>★</span>)}
            </div>
            <p className="text-gray-600 italic mb-6">"{rev.review}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full" />
              <p className="font-bold">{rev.name}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Kitchen = () => (
  <section className="h-[60vh] relative flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-black/60 z-10" />
    <div className="absolute inset-0 bg-[url('/download.png')] bg-cover bg-center" />
    <div className="relative z-20 text-center text-white">
      <motion.h2 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="text-6xl font-display font-bold mb-6"
      >
        Live Kitchen Experience
      </motion.h2>
      <p className="text-xl tracking-widest uppercase">Freshly Cooked. Authentically Served.</p>
      <motion.button 
        whileHover={{ scale: 1.1 }}
        className="mt-8 w-20 h-20 bg-brand-orange rounded-full flex items-center justify-center pl-1 shadow-2xl shadow-brand-orange/50"
      >
        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent" />
      </motion.button>
    </div>
  </section>
);

export const Offers = () => (
  <section className="py-24 bg-brand-black text-white px-10">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-5xl font-display font-bold mb-16 text-center">Exclusive Offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Bonalu Special Combo", desc: "Biryani + Starter + Drink", price: "₹599", color: "orange" },
          { title: "Family Pack", desc: "Serves 4-6 people", price: "₹1499", color: "gold" },
          { title: "Weekend Buffet", desc: "Unlimited Telangana Delicacies", price: "₹799", color: "orange" }
        ].map((offer, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.05 }}
            className={`p-1 rounded-[30px] bg-gradient-to-br from-brand-${offer.color} to-transparent`}
          >
            <div className="bg-brand-black h-full rounded-[29px] p-8 flex flex-col items-center text-center">
              <h3 className="text-2xl font-bold mb-4">{offer.title}</h3>
              <p className="text-gray-400 mb-6">{offer.desc}</p>
              <p className="text-4xl font-bold text-brand-orange mb-8">{offer.price}</p>
              <button className="w-full py-3 border border-brand-orange text-brand-orange rounded-xl hover:bg-brand-orange hover:text-white transition-all">Claim Offer</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Newsletter = () => (
  <section className="py-24 px-10 marble-bg relative">
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <h2 className="text-5xl font-display font-bold mb-6">Get Delicious Updates</h2>
      <p className="text-gray-600 mb-10">Subscribe to our newsletter and get 10% off your first order.</p>
      <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="flex-1 px-6 py-4 rounded-full border-2 border-gray-200 focus:border-brand-orange outline-none"
        />
        <button className="bg-brand-orange text-white px-10 py-4 rounded-full font-bold hover:bg-brand-black transition-all">Subscribe</button>
      </div>
    </div>
  </section>
);
