import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ArrowLeft, X, ChevronRight, 
  GlassWater, Martini, CupSoda, Coffee, 
  Flame, ChefHat, UtensilsCrossed, Soup, 
  Pizza, ConciergeBell, CakeSlice, Waves, 
  Citrus, CircleDot, Crown, PlusCircle, 
  Layers, LayoutGrid, Star, IceCream 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { menuData } from '../data/menuData';
import './FullMenu.css';

const iconMap = {
  GlassWater, Martini, CupSoda, Coffee, 
  Flame, ChefHat, UtensilsCrossed, Soup, 
  Pizza, ConciergeBell, CakeSlice, Waves, 
  Citrus, CircleDot, Crown, PlusCircle, 
  Layers, LayoutGrid, Star, IceCream
};

const FullMenu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState(menuData[0].category);
  const searchRef = useRef(null);
  const categoryRefs = useRef({});

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle click outside suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim().length > 0) {
      const allItems = menuData.flatMap(cat => cat.items);
      const filtered = allItems
        .filter(item => item.name.toLowerCase().includes(value.toLowerCase()))
        .map(item => item.name)
        .slice(0, 8); 
      
      setSuggestions([...new Set(filtered)]); 
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (name) => {
    setSearchTerm(name);
    setShowSuggestions(false);
  };

  const scrollToCategory = (category) => {
    setActiveCategory(category);
    const element = categoryRefs.current[category];
    if (element) {
      // Adjusted offset for sticky header in the white theme
      const yOffset = -220; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const filteredMenu = menuData.map(category => ({
    ...category,
    items: category.items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || Star;
    return <IconComponent size={18} />;
  };

  const isSpecial = (name) => {
    const upper = name.toUpperCase();
    return upper.includes('SPECIAL') || upper.includes('ROYAL') || upper.includes('CHEF') || upper.includes('PLATE');
  };

  return (
    <div className="full-menu-page light-theme">
      {/* Decorative Top Space to avoid navbar overlap */}
      <div className="menu-spacing-top"></div>

      <div className="menu-header">
        <div className="container">
          <div className="header-top">
            <Link to="/" className="back-to-home-btn">
              <ArrowLeft size={18} />
              <span>Explore Home</span>
            </Link>
          </div>
          
          <motion.div 
            className="title-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="menu-main-title">
              Our <span className="gold-text">Royal Gastronomy</span>
            </h1>
            <div className="title-divider">
              <span className="dot"></span>
              <span className="line"></span>
              <span className="dot"></span>
            </div>
            <p className="menu-curation-text">
              A curated selection of fine flavors, from the heart of Lucknow to the streets of Asia.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Sticky Interface - Luxury White Integration */}
      <div className="sticky-interface-wrapper">
        <div className="container">
          <div className="search-and-nav-flex" ref={searchRef}>
            <div className="search-bar-wrapper">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search your favorite delicacy..." 
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => searchTerm.trim() && setShowSuggestions(true)}
              />
              {searchTerm && (
                <button className="clear-search-btn" onClick={() => { setSearchTerm(''); setSuggestions([]); }}>
                  <X size={18} />
                </button>
              )}
              
              <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                  <motion.div 
                    className="suggestions-list"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    {suggestions.map((name, index) => (
                      <div 
                        key={index} 
                        className="suggestion-row"
                        onClick={() => handleSuggestionClick(name)}
                      >
                        <span className="suggestion-name">{name}</span>
                        <ChevronRight size={14} className="arrow" />
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {!searchTerm && (
              <div className="category-navigation">
                {menuData.map((cat) => (
                  <button
                    key={cat.category}
                    className={`nav-pill ${activeCategory === cat.category ? 'is-active' : ''}`}
                    onClick={() => scrollToCategory(cat.category)}
                  >
                    <span className="nav-icon">{getIcon(cat.icon)}</span>
                    <span className="nav-label">{cat.category}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="menu-container container">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((category) => (
            <section 
              key={category.category} 
              className="menu-group"
              ref={el => categoryRefs.current[category.category] = el}
            >
              <div className="group-header">
                <div className="group-info">
                  <div className="group-icon">{getIcon(category.icon)}</div>
                  <h2 className="group-name">{category.category}</h2>
                </div>
                <div className="group-line"></div>
              </div>
              
              <div className="dish-grid">
                {category.items.map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    className={`dish-card ${isSpecial(item.name) ? 'is-special' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx % 3 * 0.1 }}
                  >
                    {isSpecial(item.name) && (
                      <div className="card-badge">
                        <Star size={12} fill="#fff" />
                        <span>PREMIUM CHOICE</span>
                      </div>
                    )}
                    <div className="dish-details">
                      <div className="dish-header">
                        <span className="dish-name">{item.name}</span>
                        <span className="dish-price">₹{item.price}</span>
                      </div>
                      <div className="dish-divider"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="search-empty-state">
            <div className="empty-icon-box">
              <Search size={40} />
            </div>
            <h3>No results for "{searchTerm}"</h3>
            <p>Our chefs haven't crafted this one yet. Try looking for something else!</p>
            <button className="reset-search-btn" onClick={() => setSearchTerm('')}>Browse Full Collection</button>
          </div>
        )}
      </div>

      <footer className="menu-footer">
        <div className="container">
          <div className="legal-notes">
            <p>* All prices are in Indian Rupees (₹) and subject to applicable taxes.</p>
            <p>* Please inform our captains if you have any food allergies.</p>
            <p>* Standard serving sizes apply to all items.</p>
          </div>

          <div className="thank-you-signoff">
            <span className="thank-you-text">Thank You for Visiting</span>
          </div>

          <div className="footer-signoff">
            <h3 className="royalty-text">Royal Rangoli</h3>
            <p>Savoring the Tradition of Excellence</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FullMenu;
