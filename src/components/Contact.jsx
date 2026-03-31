import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact section-padding">
      <div id="reserve"></div> {/* Precise anchor for reservations */}
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Get In Touch</span>
          <h2>Visit <span className="highlight">Us Today</span></h2>
          <p>We are waiting to serve you the best multi-cuisine food in Lucknow.</p>
        </div>

        <div className="contact-wrapper">
          <motion.div 
            className="contact-info-panel"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="info-card">
              <div className="icon-box">
                <MapPin />
              </div>
              <div className="details">
                <h3>Our Address</h3>
                <p>3/145, Power House Chauraha, Sector H, LDA Colony, Lucknow, UP 226012</p>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-box">
                <Phone />
              </div>
              <div className="details">
                <h3>Call Now</h3>
                <p>073182 54638</p>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-box">
                <Clock />
              </div>
              <div className="details">
                <h3>Working Hours</h3>
                <p>Mon - Sun: 11:00 AM – 12:00 AM</p>
              </div>
            </div>

            <div className="contact-cta">
              <a href="tel:07318254638" className="btn btn-primary">Call For Reservations</a>
            </div>
          </motion.div>

          <motion.div 
            className="map-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.464972744747!2d80.90693247543542!3d26.793344676718442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bf94fa85cda9d%3A0xc3b53f6087dcd7d7!2sRoyal%20Rangoli%20Restaurant!5e0!3m2!1sen!2sin!4v1711380000000!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0, borderRadius: '12px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
