import React from 'react';
import { Laptop, Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './About.css';

export const About: React.FC = () => {
  const { about } = siteContent;

  return (
    <section id="about" className="section section--white">
      <div className="container about__grid">
        <div className="about__media">
          <div className="about__photo-wrap">
            <img
              src="/images/workspace-flatlay.jpg"
              alt="Organised digital operations flat-lay with tablet, beige file folders and minimalist planner"
              className="about__photo"
            />
          </div>

          <div className="about__diff-card card">
            <div className="about__diff-head">
              <span className="about__diff-icon" aria-hidden="true">
                <Laptop size={18} />
              </span>
              <div>
                <h3>Technical Background, VA Focus</h3>
                <small>Why software development studies help my clients</small>
              </div>
            </div>
            <ul className="about__diff-list">
              <li>
                <Check size={15} />
                <span>Quickly learns new SaaS tools, dashboards and online stores</span>
              </li>
              <li>
                <Check size={15} />
                <span>Calm, structured approach to technical troubleshooting</span>
              </li>
              <li>
                <Check size={15} />
                <span>Understands how web catalogues, forms and CRM data connect</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="about__content">
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.title}</h2>
          <p className="about__lead">{about.lead}</p>

          <div className="about__paragraphs">
            {about.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="about__highlights">
            {about.highlights.map((item) => (
              <div key={item.label} className="about__highlight-item">
                <span className="about__highlight-label">{item.label}</span>
                <strong className="about__highlight-val">{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
