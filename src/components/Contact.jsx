import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Wedding Profiles',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate send
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="sub-heading">GET IN TOUCH</span>
            <h2 className="serif">Let's Create Something Eternal</h2>
            
            <div className="contact-methods">
              <div className="method">
                <MapPin className="icon" />
                <div>
                  <h4>STUDIO LOCATION</h4>
                  <p>123 Artistic Lane, Creative Quarter, NY 10001</p>
                </div>
              </div>
              <div className="method">
                <Phone className="icon" />
                <div>
                  <h4>CALL US</h4>
                  <p>+1 (555) 000-8888</p>
                </div>
              </div>
              <div className="method">
                <Mail className="icon" />
                <div>
                  <h4>EMAIL</h4>
                  <p>hello@vkcapture.studio</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="contact-form-wrapper"
          >
            {isSent ? (
              <div className="success-message">
                <h3 className="serif">Message Sent.</h3>
                <p>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="FULL NAME" 
                    required 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="email" 
                    placeholder="EMAIL ADDRESS" 
                    required 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <select 
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option>Wedding Profiles</option>
                    <option>Personal Portraits</option>
                    <option>Cinematic Highlights</option>
                    <option>Commercial Shoots</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea 
                    placeholder="YOUR MESSAGE" 
                    rows="5"
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="submit-btn">
                  SEND MESSAGE <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
