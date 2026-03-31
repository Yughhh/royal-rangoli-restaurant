import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';

const images = [
  { url: '/RRR 2 Color Enhanced.png', title: 'Gallery Image 2' },
  { url: '/RRR 1.webp', title: 'Gallery Image 1' },
  { url: '/RRR 3.webp', title: 'Gallery Image 3' },
  { url: '/RRR 4 Color Enhanced.png', title: 'Gallery Image 4' },
  { url: '/RRR 5.webp', title: 'Gallery Image 5' },
  { url: '/RRR 6.webp', title: 'Gallery Image 6' }
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="gallery" className="gallery section-padding">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Visual Journey</span>
          <h2>Our <span className="highlight">Gallery</span></h2>
          <p>A glimpse into the royal ambiance and flavorful dishes awaiting you. Click to expand.</p>
        </div>

        <div className="gallery-grid">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedImg(img.url)}
              style={{ cursor: 'pointer' }}
            >
              <img src={img.url} alt={`Gallery ${index + 1}`} />
              <div className="gallery-click-hint">View Full Image</div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              className="lightbox-content"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
            >
              <img src={selectedImg} alt="Enlarged gallery view" />
              <button className="lightbox-close">&times;</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
