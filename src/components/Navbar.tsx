import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Link, useRouter } from '../router';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/skills-tools', label: 'Skills & Tools' },
  { to: '/education', label: 'Education' },
  { to: '/contact', label: 'Contact' },
];

interface NavbarProps {
  onNavigate?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/portfolio') {
      return pathname === '/portfolio' || pathname.startsWith('/portfolio/');
    }
    return pathname === to;
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
    onNavigate?.();
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__monogram" aria-hidden="true">
            {siteContent.brand.monogram}
          </span>
          <span className="navbar__brand-text">
            <strong>{siteContent.brand.name}</strong>
            <small>{siteContent.brand.roleTitle}</small>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={handleLinkClick}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <Link
            to="/contact"
            className="btn btn--primary btn--sm navbar__cta"
            onClick={handleLinkClick}
          >
            Get in Touch
          </Link>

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
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`navbar__mobile-link ${active ? 'navbar__mobile-link--active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="btn btn--primary navbar__mobile-cta"
              onClick={handleLinkClick}
            >
              Contact Me
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
