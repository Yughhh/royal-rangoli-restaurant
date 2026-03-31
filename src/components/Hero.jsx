import React from 'react';
import { ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          {/* Rating moved to About section */}
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Experience Royal Dining in the <span className="highlight">Heart of Lucknow</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Delicious multi-cuisine meals, warm hospitality, and unforgettable moments — where every meal feels extra special.
          </motion.p>
          
          <motion.div 
            className="hero-btns"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a href="#menu" className="btn btn-secondary">
              View Menu <ChevronRight size={18} />
            </a>
            <a href="#reserve" className="btn btn-primary">
              Reserve A Table
            </a>
          </motion.div>

          <motion.div 
            className="hero-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="info-item">
              <strong>Location:</strong>
              <span>LDA Colony, Lucknow</span>
            </div>
            <div className="info-item">
              <strong>Hours:</strong>
              <span>11:00 AM – 12:00 AM</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
