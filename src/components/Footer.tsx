import React from 'react';
import { siteContent } from '../data/siteContent';
import './Footer.css';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong className="footer__title">{siteContent.brand.roleTitle}</strong>
          <p className="footer__pos">{siteContent.brand.positioning}</p>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#skills">Skills &amp; Tools</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="footer__copy">
          © {year} General Virtual Assistant Portfolio. Built for clarity, honesty and everyday
          business support.
        </p>
      </div>
    </footer>
  );
};
