import React, { useState, useMemo } from 'react';
import { ArrowRight, ExternalLink, Layers } from 'lucide-react';
import {
  projectCategories,
  projectsList,
  type ProjectCaseStudy,
  type ProjectCategory,
  type ProjectStatusLabel,
} from '../data/projects';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import './Portfolio.css';

interface PortfolioProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const statusOptions: Array<'All' | ProjectStatusLabel> = [
  'All',
  'Previous Experience',
  'Completed Practice Project',
  'Academic Project',
  'Sample Project – In Development',
];

export const getStatusBadgeClass = (status: ProjectStatusLabel): string => {
  switch (status) {
    case 'Previous Experience':
      return 'status-badge--experienced';
    case 'Completed Practice Project':
      return 'status-badge--completed';
    case 'Academic Project':
      return 'status-badge--academic';
    case 'Sample Project – In Development':
      return 'status-badge--development';
  }
};

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatusLabel>('All');

  const filteredProjects = useMemo(() => {
    return projectsList.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === 'All' || project.status === selectedStatus;
      return matchesCat && matchesStatus;
    });
  }, [selectedCategory, selectedStatus]);

  return (
    <section id="portfolio" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Portfolio &amp; Case Studies</span>
          <h2 className="section-title">My Projects &amp; Practical Experience</h2>
          <p className="section-subtitle">
            All twelve projects below are labelled honestly to distinguish previous workplace and
            practical experience, completed practice work, academic software development and sample
            projects still in development. Click any project to inspect the full case study.
          </p>
        </div>

        {/* Filters */}
        <div className="portfolio__filters">
          <div className="portfolio__filter-group">
            <span className="portfolio__filter-label">Category:</span>
            <div className="portfolio__pills" role="group" aria-label="Filter projects by category">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${
                    selectedCategory === category ? 'filter-pill--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="portfolio__filter-group">
            <label htmlFor="status-filter" className="portfolio__filter-label">
              Project Status:
            </label>
            <select
              id="status-filter"
              className="portfolio__select"
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value as 'All' | ProjectStatusLabel)
              }
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === 'All' ? 'All Project Statuses (12)' : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="portfolio__empty card">
            <Layers size={28} aria-hidden="true" />
            <h3>No projects match that exact combination</h3>
            <p>Reset one of the filters to view the available portfolio case studies.</p>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="portfolio__grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card card">
                <div className="project-card__top">
                  <span className="project-card__number">Project {project.number}</span>
                  <span className={`status-badge ${getStatusBadgeClass(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                <div className="project-card__heading">
                  <span className="project-card__category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.shortSummary}</p>
                </div>

                <div className="project-card__preview">
                  <ProjectVisualPreview project={project} compact />
                </div>

                <div className="project-card__tools">
                  {project.toolsUsed.slice(0, 4).map((tool) => (
                    <span key={tool} className="tool-chip">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onSelectProject(project)}
                  >
                    View Case Study
                    <ArrowRight size={14} />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      {project.liveLinkLabel ?? 'View Live Project'}
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
