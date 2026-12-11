import React from 'react';
import { ArrowUpRight, Globe, Linkedin, Mail } from 'lucide-react';
import { portfolioReferenceUrl } from '../data/education';
import { siteContent } from '../data/siteContent';
import { Link } from '../router';
import './Footer.css';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const { brand, contact } = siteContent;

  return (
    <footer className="footer">
      <div className="footer__accent-bar" aria-hidden="true" />

      <div className="container footer__main">
        {/* Brand Column */}
        <div className="footer__brand">
          <div className="footer__brand-head">
            <span className="footer__monogram" aria-hidden="true">
              {brand.monogram}
            </span>
            <div>
              <strong className="footer__name">{brand.name}</strong>
              <span className="footer__role">{brand.roleTitle}</span>
            </div>
          </div>

          <p className="footer__tagline">
            Reliable administrative support, customer service, data entry and digital organisation
            for growing remote and international businesses.
          </p>

          <span className="footer__status-pill">
            <Globe size={13} aria-hidden="true" />
            Open to Remote &amp; Entry-Level VA Roles
          </span>
        </div>

        {/* Navigation Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Explore</h3>
          <nav className="footer__nav" aria-label="Footer primary navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About Felicity</Link>
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Portfolio &amp; Case Studies</Link>
          </nav>
        </div>

        {/* Background Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Background</h3>
          <nav className="footer__nav" aria-label="Footer background navigation">
            <Link to="/skills-tools">Skills &amp; Tools</Link>
            <Link to="/education">Education &amp; Experience</Link>
            <a href={portfolioReferenceUrl} target="_blank" rel="noopener noreferrer">
              Software Dev Portfolio
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <Link to="/contact">Contact Page</Link>
          </nav>
        </div>

        {/* Connect Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Connect</h3>
          <div className="footer__connect">
            <a href={`mailto:${contact.emailPlaceholder}`} className="footer__contact-link">
              <Mail size={15} aria-hidden="true" />
              <span>{contact.emailPlaceholder}</span>
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__contact-link"
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </a>

            <Link to="/contact" className="btn btn--primary btn--sm footer__cta">
              Send an Enquiry
            </Link>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} {brand.name}. General Virtual Assistant Portfolio.</p>
          <p className="footer__positioning">{brand.positioning}</p>
        </div>
      </div>
    </footer>
  );
};
