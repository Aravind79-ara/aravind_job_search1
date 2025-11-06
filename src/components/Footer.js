import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>About</h4>
          <p>Learn about our mission and vision</p>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#jobs">Job Listings</a></li>
            <li><a href="#training">Career Training</a></li>
            <li><a href="#mentoring">Mentoring</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Help & Support</h4>
          <ul>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#facebook">f</a>
            <a href="#twitter">𝕏</a>
            <a href="#linkedin">in</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Ardenia. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;