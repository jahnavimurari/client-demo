import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';

const categories = ['Starters', 'Bonalu Specials', 'Biryani', 'Tandoori', 'Desserts', 'Drinks'];

const menuItems = [
  { id: 1, name: 'Bonalu Special Biryani', price: '₹450', rating: 4.9, category: 'Biryani', image: '/assets/hyderabadi_biryani_hero.png' },
  { id: 2, name: 'Chicken 65', price: '₹320', rating: 4.8, category: 'Starters', image: '/assets/chicken_65_starter.png' },
  { id: 3, name: 'Double Ka Meetha', price: '₹180', rating: 4.7, category: 'Desserts', image: '/assets/double_ka_meetha_dessert.png' },
  { id: 4, name: 'Masala Chai', price: '₹80', rating: 4.9, category: 'Drinks', image: '/assets/masala_chai_drink.png' },
  // Add more items as needed
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Biryani');

  const filteredItems = menuItems.filter(item => item.category === activeCategory || activeCategory === 'All');

  return (
    <section id="menu" className="py-24 px-10 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-display font-bold mb-4"
          >
            Our Dynamic Menu
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full border-2 transition-all duration-300 ${
                  activeCategory === cat 
                  ? 'bg-brand-orange border-brand-orange text-white' 
                  : 'border-gray-200 text-gray-500 hover:border-brand-orange hover:text-brand-orange'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                className="glass-card rounded-3xl p-6 flex flex-col items-center text-center group"
              >
                <div className="w-48 h-48 mb-6 relative">
                  <motion.img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-contain group-hover:rotate-12 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-orange/10 blur-3xl rounded-full -z-10" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <div className="flex items-center justify-center gap-1 text-brand-orange mb-4">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-semibold">{item.rating}</span>
                </div>
                <div className="flex items-center justify-between w-full mt-auto">
                  <span className="text-2xl font-bold text-brand-black">{item.price}</span>
                  <button className="p-3 bg-brand-black text-white rounded-2xl hover:bg-brand-orange transition-colors">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
