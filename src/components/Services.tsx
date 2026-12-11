import React, { useState } from 'react';
import {
  CalendarClock,
  Check,
  FileText,
  FolderTree,
  LayoutGrid,
  Mail,
  MessageSquareHeart,
  Search,
  ShoppingBag,
  Table2,
  Users,
} from 'lucide-react';
import { servicesList, type ServiceReadiness } from '../data/services';
import './Services.css';

const serviceIcons = {
  FileText,
  Mail,
  Table2,
  Search,
  CalendarClock,
  Users,
  FolderTree,
  ShoppingBag,
  MessageSquareHeart,
  LayoutGrid,
};

export const Services: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ServiceReadiness>('All');

  const visibleServices =
    filter === 'All'
      ? servicesList
      : servicesList.filter((item) => item.readiness === filter);

  return (
    <section id="services" className="section section--cream">
      <div className="container">
        <div className="services__header-row">
          <div className="section-header services__header">
            <span className="eyebrow">Services</span>
            <h2 className="section-title">How I Support Your Business</h2>
            <p className="section-subtitle">
              Below are the ten virtual assistance services I offer or am actively developing. Each
              card clearly indicates whether I already have practical experience or am currently
              building practice evidence.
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
                  ? 'All Services (10)'
                  : option === 'Practised'
                    ? 'Practised (7)'
                    : 'Developing (3)'}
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
                    {isPractised ? 'Practised Experience' : 'Still Developing'}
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
  );
};
