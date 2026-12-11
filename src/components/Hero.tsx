import React from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  FolderKanban,
  MailCheck,
  ShieldCheck,
  Sparkles,
  TableProperties,
} from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { servicesList } from '../data/services';
import { projectsList, type ProjectCaseStudy } from '../data/projects';
import { Link } from '../router';
import './Hero.css';

interface HeroProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const whyIcons = {
  ShieldCheck,
  FolderKanban,
  Sparkles,
  Code2,
};

export const Hero: React.FC<HeroProps> = ({ onSelectProject }) => {
  const coreServicesPreview = servicesList.slice(0, 4);
  const featuredProjects = projectsList.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="home" className="home-wrapper">
      {/* Main Hero */}
      <div className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__eyebrow">{siteContent.brand.positioning}</span>
            <h1 className="hero__title">{siteContent.hero.headline}</h1>
            <p className="hero__brand-quote">“{siteContent.brand.brandStatement}”</p>
            <p className="hero__intro">{siteContent.hero.intro}</p>

            <div className="hero__cta-row">
              <Link to="/portfolio" className="btn btn--primary">
                {siteContent.hero.primaryCta}
                <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                {siteContent.hero.secondaryCta}
              </Link>
            </div>

            <p className="hero__availability">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{siteContent.hero.availabilityNote}</span>
            </p>
          </div>

          <div className="hero__visual" aria-label="Administrative and digital workspace visual">
            <div className="hero__image-frame">
              <img
                src="/images/workspace-hero.jpg"
                alt="Minimalist desk setup with laptop, linen notebook and neutral desk accessories"
                className="hero__photo"
              />
            </div>

            <div className="hero__ops-card card" aria-label="Sample digital operations dashboard">
              <div className="hero__ops-header">
                <span className="hero__ops-dot" />
                <span>Daily Operations Snapshot</span>
                <span className="hero__ops-tag">Organised</span>
              </div>
              <ul className="hero__ops-list">
                <li>
                  <MailCheck size={16} />
                  <div>
                    <strong>Inbox Labelled &amp; Filtered</strong>
                    <small>Priority threads &amp; follow-ups sorted</small>
                  </div>
                </li>
                <li>
                  <CalendarCheck2 size={16} />
                  <div>
                    <strong>Appointments Coordinated</strong>
                    <small>Calendly buffers &amp; confirmations set</small>
                  </div>
                </li>
                <li>
                  <TableProperties size={16} />
                  <div>
                    <strong>Records &amp; CRM Updated</strong>
                    <small>Clean spreadsheets &amp; contact logs</small>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Core Services Strip */}
      <div className="home-band home-band--white">
        <div className="container">
          <div className="home-band__top">
            <div>
              <span className="eyebrow">Core Support Areas</span>
              <h2 className="home-band__title">Practical Day-to-Day Business Support</h2>
            </div>
            <Link to="/services" className="btn btn--secondary btn--sm">
              Explore All Services
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="core-preview-grid">
            {coreServicesPreview.map((service) => (
              <Link key={service.id} to="/services" className="core-preview-card card">
                <div className="core-preview-card__top">
                  <span className="core-preview-card__num">{service.number}</span>
                  <span className="status-badge status-badge--experienced">
                    {service.readiness}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Projects Preview */}
      <div className="home-band home-band--cream">
        <div className="container">
          <div className="home-band__top">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 className="home-band__title">Portfolio Highlights</h2>
              <p className="home-band__sub">
                A transparent mix of practical experience, completed practice projects and academic
                work.
              </p>
            </div>
            <Link to="/portfolio" className="btn btn--secondary btn--sm">
              View All 12 Projects
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="selected-projects-grid">
            {featuredProjects.map((project) => (
              <article key={project.id} className="selected-project card">
                <div className="selected-project__meta">
                  <span className="selected-project__num">Project {project.number}</span>
                  <span
                    className={`status-badge ${
                      project.status === 'Previous Experience'
                        ? 'status-badge--experienced'
                        : project.status === 'Practice Project'
                          ? 'status-badge--completed'
                          : project.status === 'Academic Project'
                            ? 'status-badge--academic'
                            : 'status-badge--development'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.shortSummary}</p>
                <div className="selected-project__footer">
                  <span className="selected-project__cat">{project.category}</span>
                  <button
                    type="button"
                    className="selected-project__btn"
                    onClick={() => onSelectProject(project)}
                  >
                    Read Case Study <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Why Businesses Should Work With Me */}
      <div className="home-band home-band--blush">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Why Work With Me</span>
            <h2 className="section-title">Calm, Honest and Dependable Virtual Support</h2>
            <p className="section-subtitle">
              Designed for small businesses, solo founders and growing teams who need consistent
              help with everyday administrative details.
            </p>
          </div>

          <div className="why-grid">
            {siteContent.whyWorkWithMe.map((item) => {
              const Icon = whyIcons[item.icon];
              return (
                <div key={item.title} className="why-card card">
                  <div className="why-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
