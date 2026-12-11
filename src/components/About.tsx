import React from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Compass,
  FolderKanban,
  Laptop,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from '../router';
import { BotanicalDivider, PageHeroBanner } from './DecorativeElements';
import './About.css';

const helpAreas = [
  {
    title: 'Administrative Support',
    detail: 'Document preparation, formal correspondence, structured records and daily office coordination.',
  },
  {
    title: 'Customer Service',
    detail: 'Polite, timely enquiry replies, clear response templates and organised ticket tracking.',
  },
  {
    title: 'Data Management',
    detail: 'Accurate spreadsheet entry, data cleaning, simple trackers and CRM record updates.',
  },
  {
    title: 'Digital Organisation',
    detail: 'Labelled Gmail inboxes, Trello task boards, Calendly scheduling and tidy cloud folders.',
  },
];

const approachQualities = [
  {
    icon: ShieldCheck,
    title: 'Organised & Detail-Oriented',
    description:
      'I double-check records, dates, formatting and follow-ups so nothing slips through the cracks.',
  },
  {
    icon: Sparkles,
    title: 'Adaptable & Willing to Learn',
    description:
      'I enjoy learning new tools, following standard operating procedures and growing steadily with a team.',
  },
  {
    icon: Laptop,
    title: 'Comfortable With Digital Tools',
    description:
      'My software development background makes navigating online platforms, dashboards and SaaS tools natural.',
  },
  {
    icon: BookOpenCheck,
    title: 'Strong Documentation & Research',
    description:
      'Experienced in preparing formal documents, structured audit sheets, tender research and summaries.',
  },
  {
    icon: Lightbulb,
    title: 'Problem-Solving Mindset',
    description:
      'I approach unfamiliar tasks calmly, break them into clear steps and find practical solutions.',
  },
  {
    icon: Compass,
    title: 'Focused on Business Operations',
    description:
      'I genuinely enjoy supporting everyday business workflows so founders and teams can focus on core work.',
  },
];

export const About: React.FC = () => {
  return (
    <div className="subpage">
      <PageHeroBanner
        eyebrow="About Felicity Mncube"
        badge="General Virtual Assistant"
        title="Organised Administrative Support Backed by Digital Fluency"
        subtitle="Supporting businesses with everyday administrative operations, customer support, data management and digital organisation—with honesty, care and attention to detail."
      />

      {/* My Introduction */}
      <section className="section subpage-band--white">
        <div className="container about-page__intro-grid">
          <div className="about-page__media">
            <div className="editorial-frame">
              <div className="about-page__photo-card">
                <img
                  src="/images/workspace-flatlay.jpg"
                  alt="Organised digital operations workspace with tablet, neutral folders and planner"
                  className="about-page__photo"
                />
              </div>
            </div>

            <div className="about-page__quick-facts card">
              <span className="about-page__facts-label">At a Glance</span>
              <ul>
                <li>
                  <strong>Role Focus</strong>
                  <span>General Virtual Assistant (Entry-Level &amp; Growing)</span>
                </li>
                <li>
                  <strong>Core Strengths</strong>
                  <span>Administration, Customer Support, Data &amp; Digital Organisation</span>
                </li>
                <li>
                  <strong>Background</strong>
                  <span>Software Development, Documentation &amp; LMS Administration</span>
                </li>
                <li>
                  <strong>Availability</strong>
                  <span>Remote &amp; International Opportunities</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="about-page__story">
            <span className="eyebrow">My Introduction</span>
            <h2 className="section-title">Hello, I&apos;m Felicity Mncube.</h2>

            <blockquote className="about-page__quote">
              “Hello, I&apos;m Felicity Mncube. I enjoy helping businesses stay organised, manage
              everyday operations and create smoother workflows. My background in software
              development has strengthened my problem-solving abilities, attention to detail and
              confidence working with digital tools. I am building my professional path in virtual
              assistance, with a focus on administrative support, customer service, data management
              and digital organisation.”
            </blockquote>

            <div className="about-page__subsection">
              <h3>My Professional Background</h3>
              <p>
                My path into virtual assistance grew naturally from my work in software development,
                digital operations, documentation and administrative support. Across my training and
                workplace experience—including Melsoft Academy and SkillHub International—I have
                worked with structured course and learnership records, student audit spreadsheets,
                LMS administration, tender research, bid preparation and internal CRM updates.
              </p>
              <p>
                While my technical studies gave me strong digital confidence, my goal is to support
                businesses as a dependable <strong>General Virtual Assistant</strong>—bringing
                calm structure to everyday tasks rather than positioning myself as an executive-level
                specialist.
              </p>
            </div>

            <div className="about-page__cta-row">
              <Link to="/portfolio" className="btn btn--primary">
                Explore My Portfolio
                <ArrowRight size={16} />
              </Link>
              <Link to="/education" className="btn btn--secondary">
                View Education &amp; Experience
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What I Can Help With */}
      <section className="section subpage-band--blush">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What I Can Help With</span>
            <h2 className="section-title">Practical Support for Everyday Operations</h2>
            <p className="section-subtitle">
              Focused on reliable, entry-level General Virtual Assistant tasks that keep your
              records tidy, your inbox manageable and your daily schedule on track.
            </p>
          </div>

          <div className="about-page__help-grid">
            {helpAreas.map((area, index) => (
              <article key={area.title} className="about-help-card card">
                <span className="about-help-card__num">0{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* My Approach to Work */}
      <section className="section subpage-band--cream">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">My Approach to Work</span>
            <h2 className="section-title">Qualities I Bring to Every Task</h2>
            <p className="section-subtitle">
              Clear communication, honest boundaries about my experience level and consistent
              follow-through on every detail.
            </p>
          </div>

          <div className="about-page__qualities-grid">
            {approachQualities.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="about-quality-card card">
                  <div className="about-quality-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>

          <BotanicalDivider />

          {/* Why Work With Me */}
          <div className="about-why card">
            <div className="about-why__content">
              <span className="eyebrow">Why Work With Me?</span>
              <h2>A Reliable Partner for Growing Businesses</h2>
              <p>
                I understand that small business owners and remote teams need someone who listens
                carefully, keeps information confidential, asks clarifying questions when needed and
                delivers clean, organised work without unnecessary complexity.
              </p>
              <ul className="about-why__list">
                <li>
                  <Check size={16} aria-hidden="true" />
                  <span>Transparent about what I have practised and what I am actively building</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" />
                  <span>Comfortable navigating spreadsheets, CRMs, inboxes and web platforms</span>
                </li>
                <li>
                  <Check size={16} aria-hidden="true" />
                  <span>Committed to steady growth, accuracy and dependable daily communication</span>
                </li>
              </ul>
            </div>

            <div className="about-why__actions">
              <div className="about-why__badge">
                <FolderKanban size={20} aria-hidden="true" />
                <span>Ready for Remote &amp; Entry-Level VA Roles</span>
              </div>
              <Link to="/services" className="btn btn--primary">
                View My Services
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
