import React from 'react';
import { motion } from 'framer-motion';
import './Owner.css';
import ownerImg from '../assets/images/owner.png';

const Owner = () => {
  return (
    <section className="owner" id="owner">
      <div className="container">
        <div className="owner-grid">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="owner-image"
          >
            <img src={ownerImg} alt="VK Capture Studio Owner" />
            <div className="owner-tag serif">FOUNDER & LEAD PHOTOGRAPHER</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="owner-info"
          >
            <span className="sub-heading">THE VISIONARY</span>
            <h2 className="serif">Veeru Kumar</h2>
            <p className="owner-bio">
              With over a decade of experience in cinematic storytelling and architectural photography, 
              Veeru Kumar has established VK Capture Studio as a sanctuary for those who seek 
              excellence in every frame. 
            </p>
            <p className="owner-philosophy">
              "My lens is not just a tool; it's a bridge between the physical world and the 
              emotional resonance of a moment. Every click is a promise of immortality."
            </p>
            <div className="owner-signature serif">— Veeru Kumar</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Owner;
