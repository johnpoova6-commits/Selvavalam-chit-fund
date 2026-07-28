import { Link } from 'react-router-dom';
import {  Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);
import './Footer.css';
import logo from '../Asset/selvam.png'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="footer-logo" onClick={() => window.scrollTo(0, 0)}>
                  <img src={logo} className='footernavbarlogo-image btmimg'></img>
                <span>
                  {/* <span className="logo-primary">SELVAVALAM</span> Chit Funds */}
                </span>
              </Link>
              <p className="footer-tagline">
                Trusted savings and chit fund services for your financial growth and security.
              </p>
              <div className="footer-social">
                <a href="https://www.facebook.com/people/Selvavalam-Chits-Pvt-Ltd/61591906105392/" className="social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  <FacebookIcon />
                </a>
                <a href="https://www.instagram.com/selvavalam_chits/" className="social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                </a>
                <a href="https://wa.me/919585585555" className="social-link" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/" onClick={() => window.scrollTo(0, 0)}>Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/plans">Chit Plans</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Services</h4>
              <ul>
                <li><Link to="/plans">Chit Fund Plans</Link></li>
                <li><Link to="/plans">Savings Scheme</Link></li>
                <li><Link to="/plans">Investment Plans</Link></li>
                <li><Link to="/contact">Customer Support</Link></li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4>Contact Info</h4>
              <div className="contact-item">
                   <a
                href="https://wa.me/919842727993"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
              >
                <Phone size={18} />
              </a>
              
                <div className="contact-links">
                  <a
                    href="https://wa.me/919842727993?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20chit%20fund%20plans."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    +91 98427 27993
                  </a>
                  <span className="contact-separator"> / </span>
                  <a
                    href="https://wa.me/919585585555?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20chit%20fund%20plans."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    +91 95855 85555
                  </a>
                </div>
              </div>
              <div className="contact-item">
                                      <a
                          href="mailto:selvavalamchits@gmail.com"
                          className="icon-link"
                        >
                          <Mail size={18} />
                        </a>
                                    
                <a href="mailto:selvavalamchits@gmail.com" className="contact-link">
                  selvavalamchits@gmail.com
                </a>
              </div>
              <div className="contact-item">
                                  <a
                      href="https://www.google.com/maps/search/?api=1&query=Bharthidasan+nagar+lotus+furniture+opposite+vellapalayam+gobi+638476"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link"
                    >
                      <MapPin size={18} />
                    </a>
                
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Bharthidasan+nagar+lotus+furniture+opposite+vellapalayam+gobi+638476"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  Bharthidasan Nagar, Lotus Furniture Opposite, Vellapalayam, Gobi-638476
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {currentYear} Selvavalam Chit Funds. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
