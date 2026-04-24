import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';
import weddingImg from '../assets/images/wedding.png';
import portraitImg from '../assets/images/portrait.png';

const services = [
  {
    id: '01',
    title: 'Wedding Profiles',
    description: 'Comprehensive storytelling of your union, focusing on authentic emotions and refined aesthetics.',
    image: weddingImg,
    side: 'left'
  },
  {
    id: '02',
    title: 'Personal Portraits',
    description: 'Bespoke portraiture that captures your unique essence through a cinematic lens.',
    image: portraitImg,
    side: 'right'
  },
  {
    id: '03',
    title: 'Cinematic Highlights',
    description: 'High-end videography that transforms moments into timeless cinematic experiences.',
    image: weddingImg, // Reusing for now or I can generate more
    side: 'left'
  }
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="serif">Our Services</h2>
            <p className="services-intro">
              We provide a bespoke visual experience, tailored to capture the essence of your 
              most significant moments with architectural precision and emotional depth.
            </p>
          </motion.div>
          <div className="services-meta serif">
            SERVICES 2024 / 01 — 06
          </div>
        </div>

        <div className="services-list">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`service-card ${service.side}`}
            >
              <div className="service-info">
                <span className="service-number serif">{service.id}</span>
                <h3 className="serif">{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="explore-link">EXPLORE MORE</a>
              </div>
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
