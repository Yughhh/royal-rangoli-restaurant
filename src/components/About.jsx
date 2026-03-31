import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-wrapper">
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="image-stack">
              <img src="/RRR 5.webp" alt="Royal Dining Experience" className="img-main" />
              <div className="experience-badge">
                <span className="number">10+</span>
                <span className="text">Years of Royal Hospitality</span>
              </div>
              <div className="rating-ribbon">
                <div className="stars">
                  <Star size={12} fill="#D4AF37" color="#D4AF37" />
                  <Star size={12} fill="#D4AF37" color="#D4AF37" />
                  <Star size={12} fill="#D4AF37" color="#D4AF37" />
                  <Star size={12} fill="#D4AF37" color="#D4AF37" />
                  <Star size={12} fill="#D4AF37" color="#D4AF37" />
                </div>
                <span>4.4 Rated by 800+ Customers</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="sub-title">Our Story</span>
            <h2>A Tradition of <span className="highlight">Taste & Elegance</span></h2>
            <p className="lead">
              At Royal Rangoli, we believe that dining is not just about food; it's about the experience of togetherness, celebration, and royal comfort.
            </p>
            <p>
              Located in the heart of Lucknow, we take pride in serving authentic multi-cuisine dishes crafted from the freshest ingredients and time-honored recipes. From aromatic Indian spices to sizzling Chinese platters, every dish is a masterpiece designed to delight your senses.
            </p>
            <p>
              Whether it's a cozy family dinner, a casual outing with friends, or a grand celebration, we make every visit special with our warm hospitality and premium ambiance — all at prices that offer true value.
            </p>

            <div className="about-features">
              <div className="feature">
                <strong>Fresh Ingredients</strong>
                <p>Sourced daily for the best quality</p>
              </div>
              <div className="feature">
                <strong>Expert Chefs</strong>
                <p>Masters of multi-cuisine flavors</p>
              </div>
            </div>

            <a href="#menu" className="btn btn-outline">Learn More</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
