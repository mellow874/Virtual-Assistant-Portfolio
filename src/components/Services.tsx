import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  FileText,
  FolderTree,
  LayoutGrid,
  Mail,
  MessageSquareHeart,
  Search,
  Table2,
  Users,
} from 'lucide-react';
import { servicesList, type ServiceReadiness } from '../data/services';
import { Link } from '../router';
import { PageHeroBanner } from './DecorativeElements';
import './Services.css';

const serviceIcons = {
  FileText,
  Mail,
  Table2,
  Search,
  CalendarClock,
  Users,
  FolderTree,
  MessageSquareHeart,
  LayoutGrid,
};

export const Services: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ServiceReadiness>('All');

  const practisedCount = servicesList.filter((s) => s.readiness === 'Practised').length;
  const developingCount = servicesList.filter((s) => s.readiness === 'Developing').length;

  const visibleServices =
    filter === 'All'
      ? servicesList
      : servicesList.filter((item) => item.readiness === filter);

  return (
    <div className="subpage">
      <PageHeroBanner
        eyebrow="Virtual Assistant Services"
        badge="Entry-Level & Practical Support"
        title="How I Support Your Everyday Business Operations"
        subtitle="Accessible, practical General Virtual Assistant services designed to keep your inbox, schedules, records, research and digital files organised—without overstating my scope."
      />

      <section className="section subpage-band--cream">
        <div className="container">
          <div className="services__header-row">
            <div className="section-header services__header">
              <span className="eyebrow">Service Directory</span>
              <h2 className="section-title">Nine Core Support Areas</h2>
              <p className="section-subtitle">
                Each service card shows realistic deliverables and clearly distinguishes between
                areas where I have practical experience and areas I am actively developing.
              </p>
            </div>

            <div className="services__filters" role="group" aria-label="Filter services by readiness">
              {(['All', 'Practised', 'Developing'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-pill ${filter === option ? 'filter-pill--active' : ''}`}
                  onClick={() => setFilter(option)}
                >
                  {option === 'All'
                    ? `All Services (${servicesList.length})`
                    : option === 'Practised'
                      ? `Practised (${practisedCount})`
                      : `Developing (${developingCount})`}
                </button>
              ))}
            </div>
          </div>

          <div className="services__grid">
            {visibleServices.map((service) => {
              const Icon = serviceIcons[service.icon];
              const isPractised = service.readiness === 'Practised';
              return (
                <article key={service.id} className="service-card card">
                  <div className="service-card__top">
                    <div className="service-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span
                      className={`status-badge ${
                        isPractised ? 'status-badge--experienced' : 'status-badge--development'
                      }`}
                    >
                      {isPractised ? 'Practised Experience' : 'Actively Developing'}
                    </span>
                  </div>

                  <div className="service-card__heading">
                    <span className="service-card__num">{service.number}</span>
                    <h3>{service.title}</h3>
                  </div>

                  <p className="service-card__summary">{service.summary}</p>

                  <ul className="service-card__list">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="service-card__note">{service.readinessNote}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section subpage-band--blush">
        <div className="container">
          <div className="services-cta card">
            <div>
              <span className="eyebrow">See It In Practice</span>
              <h2>Want to Inspect Concrete Examples?</h2>
              <p>
                Explore my portfolio case studies for spreadsheet samples, Gmail organisation
                workflows, recreated business letters, Calendly scheduling and more.
              </p>
            </div>
            <div className="services-cta__actions">
              <Link to="/portfolio" className="btn btn--primary">
                View Portfolio Case Studies
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Enquire About Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
