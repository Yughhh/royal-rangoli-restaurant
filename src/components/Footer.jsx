import React from 'react';
import { Facebook, Instagram, Twitter, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/RRR Logo.PNG" alt="Royal Rangoli" />
              <h2>Royal Rangoli</h2>
            </div>
            <p>
              The premier multi-cuisine dining destination in Lucknow. Experience authentic flavors, warm hospitality, and a royal atmosphere.
            </p>
            <div className="social-links">
              <a href="#"><Facebook size={20} /></a>
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Twitter size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Our Story</a></li>
              <li><a href="#menu">Our Signature Menu</a></li>
              <li><a href="#gallery">Gallery & Ambience</a></li>
              <li><a href="#contact">Visit & Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <div className="footer-info-item">
              <MapPin size={18} />
              <span>3/145, Power House Chauraha, Sector H, LDA Colony, Lucknow, UP 226012</span>
            </div>
            <div className="footer-info-item">
              <Phone size={18} />
              <span>073182 54638</span>
            </div>
            <div className="footer-info-item">
              <span>Open: 11:00 AM – 12:00 AM</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Royal Rangoli Restaurant. All Rights Reserved.</p>
          <p>Designed with ❤️ in Lucknow</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
