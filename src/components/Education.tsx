import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import {
  educationAndExperienceTimeline,
  portfolioReferenceUrl,
  relevantExperienceHighlights,
  type TimelineKind,
} from '../data/education';
import { Link } from '../router';
import { BotanicalDivider, PageHeroBanner } from './DecorativeElements';
import './Education.css';

const kindIcons: Record<TimelineKind, React.FC<{ size?: number }>> = {
  Education: GraduationCap,
  'Work Experience': Briefcase,
  Internship: Sparkles,
  Volunteer: HeartHandshake,
};

export const Education: React.FC = () => {
  return (
    <div className="subpage">
      <PageHeroBanner
        eyebrow="Background & Growth"
        badge="Software & Operations Foundation"
        title="Education & Experience"
        subtitle="How my software development training, platform work, LMS administration and business research experience support my work as a General Virtual Assistant."
      />

      {/* Timeline */}
      <section className="section subpage-band--white">
        <div className="container">
          <div className="edu-page__header-row">
            <div className="section-header edu-page__header">
              <span className="eyebrow">Professional Timeline</span>
              <h2 className="section-title">Education &amp; Workplace Background</h2>
              <p className="section-subtitle">
                Every role and qualification below reflects my actual background—presented for how
                it strengthens digital confidence, organisation, problem-solving and attention to
                detail in virtual assistance.
              </p>
            </div>

            <a
              href={portfolioReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              Software Developer Portfolio
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="timeline">
            {educationAndExperienceTimeline.map((entry) => {
              const Icon = kindIcons[entry.kind];
              return (
                <article key={entry.id} className="timeline-item">
                  <div className="timeline-item__marker" aria-hidden="true">
                    <Icon size={18} />
                  </div>

                  <div className="timeline-item__card card">
                    <div className="timeline-item__top">
                      <span className="timeline-item__kind">{entry.kind}</span>
                      {entry.period && (
                        <span className="timeline-item__period">{entry.period}</span>
                      )}
                    </div>

                    <h3>{entry.title}</h3>
                    <p className="timeline-item__org">{entry.organisation}</p>
                    <p className="timeline-item__desc">{entry.description}</p>

                    <div className="timeline-item__relevance">
                      <strong>Transferable VA &amp; Operational Value:</strong>
                      <ul>
                        {entry.vaRelevance.map((point) => (
                          <li key={point}>
                            <CheckCircle2 size={14} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Relevant Experience Highlights */}
      <section className="section subpage-band--blush">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Practical Highlights</span>
            <h2 className="section-title">Relevant Operational &amp; Administrative Experience</h2>
            <p className="section-subtitle">
              Specific responsibilities from my background that translate directly into dependable
              General Virtual Assistant support.
            </p>
          </div>

          <div className="edu-highlights-grid">
            {relevantExperienceHighlights.map((item, idx) => (
              <div key={item} className="edu-highlight-card card">
                <span className="edu-highlight-card__num">0{idx + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <BotanicalDivider />

          <div className="edu-cta card">
            <div>
              <span className="eyebrow">Next Step</span>
              <h2>See These Skills Applied Across 12 Case Studies</h2>
              <p>
                Explore my portfolio to see spreadsheet samples, email workflows, CRM records,
                appointment scheduling and my academic e-commerce project.
              </p>
            </div>
            <div className="edu-cta__actions">
              <Link to="/portfolio" className="btn btn--primary">
                Explore Portfolio
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Contact Felicity
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
