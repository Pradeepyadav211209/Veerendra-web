import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import heroImage from '../assets/images/hero.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hero-text"
        >
          <span className="sub-heading">CURATED EXCELLENCE</span>
          <h1 className="serif">The Art of Still & Motion</h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hero-image-wrapper"
        >
          <img src={heroImage} alt="Professional Camera Setup" />
          <div className="image-overlay"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
