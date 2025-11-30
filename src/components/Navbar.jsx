import React, { useState, useEffect } from 'react';
import { Menu, X, Search, User, Heart, ShoppingCart, Phone, Plus } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop All', href: '#shop' },
    { name: 'Men', href: '#men', hasSubmenu: true },
    { name: 'Women', href: '#women', hasSubmenu: true },
    { name: 'Fragrance', href: '#fragrance' },
    { name: 'Footwear', href: '#footwear' },
    { name: 'Accessories', href: '#accessories' },
    { name: 'Special Price', href: '#special', highlight: true },
    { name: 'Our Stores', href: '#stores' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <>
      <div className="announcement-bar">
        NEW YEAR 20% OFF AUTO APPLIED ON CHECKOUT
      </div>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">

          {/* Left: Search */}
          <div className="nav-left">
            <div className="search-bar">
              <Search size={20} className="search-icon" />
              <input type="text" placeholder="Search entire store here..." />
            </div>
          </div>

          {/* Center: Logo */}
          <div className="nav-center">
            <a href="#home" className="logo">
              DadScooter
            </a>
          </div>

          {/* Right: Icons */}
          <div className="nav-right">
            <a href="#account" className="nav-icon hide-mobile"><User size={24} /></a>
            <a href="#wishlist" className="nav-icon hide-mobile"><Heart size={24} /></a>
            <a href="#cart" className="nav-icon"><ShoppingCart size={24} /></a>
            <button className="mobile-toggle" onClick={() => setIsOpen(true)}>
              <Menu size={24} />
            </button>
          </div>

          {/* Mobile Menu Drawer */}
          <div className={`mobile-menu-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)}></div>
          <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
            <div className="mobile-menu-header">
              <button className="close-menu" onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <ul className="mobile-nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <div className="nav-link-wrapper">
                    <a
                      href={link.href}
                      className={link.highlight ? 'highlight-link' : ''}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </a>
                    {link.hasSubmenu && <Plus size={16} className="submenu-icon" />}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
