import { Link } from 'react-router-dom';
import { Github, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>UCU Innovators Hub</h3>
            <p>Showcasing student innovations and research projects from Uganda Christian University.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/gallery" className="footer-link">Gallery</Link>
            <Link to="/login" className="footer-link">Login</Link>
            <Link to="/register" className="footer-link">Register</Link>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <div className="footer-contact">
              <MapPin size={16} />
              <span>Uganda Christian University, Mukono</span>
            </div>
            <div className="footer-contact">
              <Mail size={16} />
              <span>innovators@ucu.ac.ug</span>
            </div>
            <div className="footer-contact">
              <Github size={16} />
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} UCU Innovators Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
