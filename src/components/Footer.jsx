import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <h3 className="footer-title">Sweet Bites Bakery</h3>
        <p className="footer-contact">Email: support@sweetbites.com</p>
        <p className="footer-contact">Phone: +91-1234567890</p>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} Sweet Bites Bakery. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
