import React from 'react';
import { Award, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { initialEducationEntries, type EducationKind } from '../data/education';
import './Education.css';

const kindIcons: Record<EducationKind, React.FC<{ size?: number }>> = {
  Education: GraduationCap,
  Certificate: Award,
  'Short Course': BookOpen,
  'Training Programme': BookOpen,
  'Professional Development': Sparkles,
};

export const Education: React.FC = () => {
  return (
    <section id="education" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Growth &amp; Learning</span>
          <h2 className="section-title">Education and Professional Development</h2>
          <p className="section-subtitle">
            Dedicated space for verified education, certificates, short courses, training
            programmes and ongoing professional development. No qualifications are invented—update{' '}
            <code>src/data/education.ts</code> when adding your credentials.
          </p>
        </div>

        <div className="education-grid">
          {initialEducationEntries.map((entry) => {
            const Icon = kindIcons[entry.kind];
            const isInProgress = entry.status === 'In Progress';
            return (
              <article key={entry.id} className="edu-card card">
                <div className="edu-card__top">
                  <span className="edu-card__kind">
                    <Icon size={15} />
                    {entry.kind}
                  </span>
                  <span
                    className={`status-badge ${
                      isInProgress ? 'status-badge--completed' : 'status-badge--development'
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>

                <h3>{entry.title}</h3>
                <div className="edu-card__meta">
                  <span>{entry.institution}</span>
                  <span>·</span>
                  <span>{entry.period}</span>
                </div>
                <p>{entry.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
