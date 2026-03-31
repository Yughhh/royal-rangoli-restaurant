import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './Reviews.css';

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Local Guide",
    review: "Delicious and flavorful food! The Paneer Tikka Masala is best in class. Great place for family dinners.",
    rating: 5
  },
  {
    name: "Anjali Gupta",
    role: "Customer",
    review: "Excellent service and polite staff. Great value for money and very comfortable environment.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    role: "Lucknow Foodie",
    review: "The Lucknowi Biryani here is surprisingly authentic. Must visit for multicuisine lovers.",
    rating: 4
  }
];

const Reviews = () => {
  return (
    <section className="reviews section-padding">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Testimonials</span>
          <h2>Voices of Our <span className="highlight">Royalty</span></h2>
          <p>What our valued guests have to say about their dining experience.</p>
        </div>

        <div className="reviews-grid">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              className="review-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="quote-icon">
                <Quote size={30} fill="rgba(106, 30, 44, 0.1)" />
              </div>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < item.rating ? "#D4AF37" : "none"} 
                    color={i < item.rating ? "#D4AF37" : "#DDD"} 
                  />
                ))}
              </div>
              <p className="review-text">{item.review}</p>
              <div className="reviewer">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
