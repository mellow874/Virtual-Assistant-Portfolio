import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Navbar.css';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#skills', label: 'Skills & Tools' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

interface NavbarProps {
  onNavigate?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
    onNavigate?.();
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__monogram" aria-hidden="true">
            {siteContent.brand.monogram}
          </span>
          <span className="navbar__brand-text">
            <strong>{siteContent.brand.roleTitle}</strong>
            <small>Administrative &amp; Digital Support</small>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href="#contact"
            className="btn btn--primary btn--sm navbar__cta"
            onClick={handleLinkClick}
          >
            Get in Touch
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="navbar__mobile">
          <nav className="container navbar__mobile-links" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__mobile-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn--primary navbar__mobile-cta"
              onClick={handleLinkClick}
            >
              Contact Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
