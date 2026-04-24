import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ChevronRight, X, MessageCircle } from 'lucide-react';
import './Booking.css';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleWhatsAppBooking = () => {
    const phoneNumber = "918602562843"; // Updated WhatsApp Number
    const message = `Hello VK Capture Studio! I would like to book a session for: ${selectedService}. Please let me know the availability.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const services = [
    "Wedding Profiles",
    "Personal Portraits",
    "Cinematic Highlights",
    "Commercial Shoots"
  ];

  return (
    <>
      <section className="booking-cta" id="booking-cta">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="cta-card"
          >
            <div className="cta-info">
              <h2 className="serif">Secure Your Session</h2>
              <p>Limited slots available for the current season. Book your consultation today.</p>
            </div>
            <button className="book-now-btn" onClick={() => setIsOpen(true)}>
              START BOOKING <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="booking-overlay"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="booking-modal"
            >
              <button className="close-booking" onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>

              <div className="booking-steps">
                <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>1</div>
                <div className="line"></div>
                <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>2</div>
              </div>

              {step === 1 && (
                <div className="step-content">
                  <h3 className="serif">Select Your Service</h3>
                  <div className="service-options">
                    {services.map(s => (
                      <div 
                        key={s} 
                        className={`opt ${selectedService === s ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedService(s);
                          setStep(2);
                        }}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="step-content success">
                  <h3 className="serif">Confirm Booking</h3>
                  <p>You've selected <strong>{selectedService}</strong>. <br/> Click below to finalize your booking via WhatsApp.</p>
                  
                  <div className="confirm-actions">
                    <button className="whatsapp-btn" onClick={handleWhatsAppBooking}>
                      <MessageCircle size={20} /> SEND TO WHATSAPP
                    </button>
                    <button className="back-link" onClick={() => setStep(1)}>Choose different service</button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Booking;
