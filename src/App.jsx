import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Menu from './components/Menu';
import ChefSpecial from './components/ChefSpecial';
import Reservation from './components/Reservation';
import Gallery from './components/Gallery';
import Loading from './components/Loading';
import AntiGravityBackground from './components/AntiGravityBackground';
import { Reviews, Kitchen, Offers, Newsletter } from './components/Sections';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Instagram, Facebook, Twitter, MapPin, Phone, Clock } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-10 py-6 flex justify-between items-center bg-transparent backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <img src="/WhatsApp Image 2026-05-08 at 10.29.02 PM.jpeg" alt="Logo" className="w-14 h-14 rounded-full border-2 border-brand-orange shadow-lg" />
        <span className="text-2xl font-display font-bold tracking-tighter">BONALU <span className="text-brand-orange">KITCHEN</span></span>
      </div>
      <div className="hidden md:flex gap-10 font-semibold text-sm uppercase tracking-widest text-brand-black">
        <a href="#menu" className="hover:text-brand-orange transition-colors">Menu</a>
        <a href="#experience" className="hover:text-brand-orange transition-colors">Experience</a>
        <a href="#reservation" className="hover:text-brand-orange transition-colors">Reservation</a>
        <a href="#contact" className="hover:text-brand-orange transition-colors">Contact</a>
      </div>
      <button className="bg-brand-black text-white px-6 py-2 rounded-full font-bold hover:bg-brand-orange transition-all">Order Now</button>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-brand-black text-white py-20 px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-display font-bold mb-6">BONALU <span className="text-brand-orange">KITCHEN</span></h2>
          <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
            Bringing the soul of Telangana to your plate. Our commitment to authenticity and luxury ensures every meal is a celebration of flavor and culture.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all cursor-pointer">
              <Instagram size={18} />
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all cursor-pointer">
              <Facebook size={18} />
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all cursor-pointer">
              <Twitter size={18} />
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-bold mb-6 text-brand-orange">Location</h3>
          <div className="flex flex-col gap-4 text-gray-400">
            <div className="flex items-start gap-3">
              <MapPin className="text-brand-orange shrink-0" size={20} />
              <p>Plot 42, Jubilee Hills, <br />Road No. 36, Hyderabad</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-brand-orange shrink-0" size={20} />
              <p>+91 40 1234 5678</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-6 text-brand-orange">Hours</h3>
          <div className="flex flex-col gap-4 text-gray-400">
            <div className="flex items-start gap-3">
              <Clock className="text-brand-orange shrink-0" size={20} />
              <div>
                <p>Mon - Thu: 12pm - 11pm</p>
                <p>Fri - Sun: 12pm - 1am</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
        &copy; 2026 Bonalu Kitchen. All Rights Reserved. Designed for Excellence.
      </div>
    </footer>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const cursor = document.getElementById('custom-cursor');
    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="relative">
      <Loading />
      {/* Custom Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-brand-orange z-[60] origin-left" style={{ scaleX }} />
      
      <AntiGravityBackground />
      <Navbar />
      
      <main>
        <Hero />
        <Menu />
        <ChefSpecial />
        <Reviews />
        <Kitchen />
        <Gallery />
        <Offers />
        <Reservation />
        <Newsletter />
      </main>

      <Footer />

      {/* Global Cursor Effect (Optional but Premium) */}
      <div className="fixed top-0 left-0 w-8 h-8 bg-brand-orange/30 rounded-full pointer-events-none z-[100] blur-md -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 hidden md:block" id="custom-cursor" />
    </div>
  );
}

export default App;
