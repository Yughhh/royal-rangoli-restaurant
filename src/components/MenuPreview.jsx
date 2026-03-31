import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './MenuPreview.css';

const signatureDishes = [
  {
    id: 1,
    name: "Butter Paneer",
    price: "₹340",
    image: "/butter-paneer.png",
    category: "Indian Veg"
  },
  {
    id: 2,
    name: "Chicken Biryani",
    price: "₹420",
    image: "/chicken-biryani.png",
    category: "Lucknowi Special"
  },
  {
    id: 3,
    name: "Paneer Tikka Masala",
    price: "₹360",
    image: "/paneer-tikka-masala.png",
    category: "Indian Veg"
  },
  {
    id: 4,
    name: "Chinese Platter",
    price: "₹450",
    image: "/chinese-platter.png",
    category: "Chinese Special",
    description: "Includes Chowmein, Momo, and Manchurian"
  },
  {
    id: 5,
    name: "Hakka Noodles",
    price: "₹280",
    image: "/hakka-noodles.png",
    category: "Chinese"
  },
  {
    id: 6,
    name: "Royal Mocktails",
    price: "₹180",
    image: "/mocktails.png",
    category: "Beverages"
  }
];

const MenuPreview = () => {
  return (
    <section id="menu" className="menu-preview section-padding">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Signature Menu</span>
          <h2>Must Try <span className="highlight">Delicacies</span></h2>
          <p>Handpicked favorites from our extensive multi-cuisine menu.</p>
        </div>

        <div className="menu-grid">
          {signatureDishes.map((dish, index) => (
            <motion.div 
              key={dish.id}
              className="menu-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="menu-item-image">
                <img src={dish.image} alt={dish.name} />
                <div className="item-overlay">
                  <span className="category">{dish.category}</span>
                </div>
              </div>
              <div className="menu-item-info">
                <h3>{dish.name}</h3>
                {dish.description && <p className="dish-desc">{dish.description}</p>}
                <span className="price">{dish.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="menu-cta">
          <Link to="/menu" className="btn btn-primary">Explore Full Menu</Link>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
