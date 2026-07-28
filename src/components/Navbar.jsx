import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, X, } from 'lucide-react';
import './Navbar.css';
import logo from '../Asset/selvam.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
     { path: '/mission', label: 'Mission & Vision' },
    { path: '/plans', label: 'Chit Plans' },
     { path: '/Oursuccess', label: 'Our Success Story' },
      { path: '/contact', label: 'Contact Us' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          {/* <span className='navbarlogo-image'>
                      
                    </span> */}<img src={logo} className='navbarlogo-image' alt="Logo" />
          <span>
            {/* <span className="navlogo-primary">SELVAVALAM</span><span className='logo-span'>Chit Funds</span>  */}
          </span>
        </Link>



        <div className={`navbar-menu ${isOpen ? "navbar-menu-open" : ""}`}>
          <button
            className="navbar-close"
            onClick={() => setIsOpen(false)}
          >
            <X size={24} />
          </button>

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link navbar-link-active"
                  : "navbar-link"
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}

        </div>
   <a
  href="https://wa.me/919585585555?text=Hi,%20I%20am%20interested%20in%20your%20Chit%20Fund%20plans."
  className="navbar-cta"
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => setIsOpen(false)}
>
  <MessageCircle size={20} />
  <span>WhatsApp</span>
</a>
        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={24} />
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
