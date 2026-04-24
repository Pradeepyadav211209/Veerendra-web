import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Lock, Unlock } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isAdmin, setIsAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    const newClicks = logoClicks + 1;
    setLogoClicks(newClicks);
    if (newClicks >= 3) {
      const password = prompt('Enter Admin Password:');
      if (password === 'admin') {
        setIsAdmin(!isAdmin);
        alert(isAdmin ? 'Admin Mode Disabled' : 'Admin Mode Enabled');
      }
      setLogoClicks(0);
    }
  };

  const navLinks = [
    { name: 'SERVICES', href: '#services' },
    { name: 'ABOUT', href: '#about' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <div className="logo serif" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          VK Capture Studio {isAdmin && <Unlock size={14} className="admin-icon" />}
        </div>
        
        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.name}><a href={link.href}>{link.name}</a></li>
          ))}
        </ul>

        <div className="nav-actions">
          <button 
            className="book-btn hide-mobile" 
            onClick={() => document.getElementById('booking-cta')?.scrollIntoView()}
          >
            BOOK SESSION
          </button>
          
          <button 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="mobile-menu"
          >
            <div className="mobile-menu-header">
              <div className="logo serif">VK</div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={32} />
              </button>
            </div>
            
            <ul className="mobile-nav-links">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} onClick={() => setMobileMenuOpen(false)} className="serif">{link.name}</a>
                </li>
              ))}
            </ul>
            
            <button 
              className="mobile-book-btn" 
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById('booking-cta')?.scrollIntoView();
              }}
            >
              BOOK A SESSION
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
