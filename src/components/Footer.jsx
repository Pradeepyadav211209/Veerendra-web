import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <h2 className="serif">Ready to capture your story?</h2>
          <div className="cta-buttons">
            <button className="cta-primary" onClick={() => scrollToSection('booking-cta')}>
              BOOK A SESSION
            </button>
            <button className="cta-secondary" onClick={() => scrollToSection('gallery')}>
              VIEW PORTFOLIO
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <ul className="footer-links">
            <li>
              <a 
                href="https://www.instagram.com/vkcapture98?igsh=MXNvZ2tvZm5ndGt5bA==" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                INSTAGRAM
              </a>
            </li>
            <li><a href="#privacy">PRIVACY POLICY</a></li>
            <li><a href="#terms">TERMS OF SERVICE</a></li>
          </ul>
          <p className="copyright">
            © 2024 VK CAPTURE STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
