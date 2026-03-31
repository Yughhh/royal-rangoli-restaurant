import React from 'react';
import { Utensils, Users, Award, Heart, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';
import './WhyChooseUs.css';

const features = [
  {
    icon: <Wallet size={40} />,
    title: "Premium Yet Affordable",
    desc: "Experience fine dining quality without the heavy price tag."
  },
  {
    icon: <Users size={40} />,
    title: "Family Friendly",
    desc: "A warm, welcoming environment perfect for all age groups."
  },
  {
    icon: <Utensils size={40} />,
    title: "Multi-Cuisine Variety",
    desc: "Authentic Indian, Chinese, Continental, and Fusion dishes."
  },
  {
    icon: <Heart size={40} />,
    title: "Memorable Ambiance",
    desc: "Comfortable seating and decor that makes every meal royal."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-us section-padding">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Why Visit Us</span>
          <h2>The Royal <span className="highlight">Difference</span></h2>
          <p>We combine tradition with modern hospitality to give you a dining experience like no other.</p>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="icon-wrapper">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
