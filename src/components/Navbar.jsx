import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Force scrolled state (solid background/dark text) 
      // if on /menu page OR if scrolled down > 50px
      if (location.pathname === '/menu') {
        setIsScrolled(true);
      } else {
        setIsScrolled(window.scrollY > 50);
      }
    };
    
    // Set initial state correctly on route change
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <nav className={`navbar ${isScrolled || location.pathname === '/menu' ? 'scrolled' : ''}`}>

      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <span><Phone size={14} /> 073182 54638</span>
              <span><MapPin size={14} /> LDA Colony, Lucknow</span>
            </div>
            <div className="opening-hours">
              Open: 11:00 AM – 12:00 AM
            </div>
          </div>
        </div>
      </div>
      
      <div className="main-nav">
        <div className="container">
          <div className="nav-wrapper">
            <div className="logo">
              <img src="/RRR Logo.PNG" alt="Royal Rangoli Logo" />
              <div className="logo-text">
                <h1 className="logo-title">
                  <span className="royal-text">Royal </span>
                  <span className="rangoli-text">Rangoli</span>
                </h1>
                <p>Premium Restaurant</p>
              </div>
            </div>

            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><a href="/#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
              <li><a href="/#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
              <li><a href="/#menu" onClick={() => setIsMenuOpen(false)}>Menu</a></li>
              <li><a href="/#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</a></li>
              <li><a href="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
              <li className="mobile-only"><a href="/#reserve" className="btn btn-primary">Reserve Now</a></li>
            </ul>

            <div className="nav-actions">
              <a href="/#reserve" className="btn btn-primary desktop-only">Book A Table</a>
              <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
