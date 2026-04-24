import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-content"
          >
            <span className="sub-heading">OUR STORY</span>
            <h2 className="serif">Defining the Lens of Tomorrow</h2>
            <p className="lead">
              VK Capture Studio was born from a singular vision: to bridge the gap between 
              raw emotion and architectural precision. We don't just take photos; we curate 
              visual legacies.
            </p>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-number serif">12+</span>
                <span className="stat-label">Years of Excellence</span>
              </div>
              <div className="stat-item">
                <span className="stat-number serif">500+</span>
                <span className="stat-label">Stories Captured</span>
              </div>
              <div className="stat-item">
                <span className="stat-number serif">15</span>
                <span className="stat-label">Global Awards</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="about-image"
          >
            <div className="image-stack">
              <div className="main-img"></div>
              <div className="accent-box"></div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="philosophy"
        >
          <div className="phil-card">
            <h3 className="serif">Precision</h3>
            <p>Every frame is a calculation of light, shadow, and geometry.</p>
          </div>
          <div className="phil-card">
            <h3 className="serif">Emotion</h3>
            <p>We capture the moments between the poses, the truth of the feeling.</p>
          </div>
          <div className="phil-card">
            <h3 className="serif">Artistry</h3>
            <p>Your story deserves more than a record; it deserves a masterpiece.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
