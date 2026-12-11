import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  X,
} from 'lucide-react';
import { projectsList, type ProjectCaseStudy } from '../data/projects';
import { getStatusBadgeClass } from './Portfolio';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = projectsList.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? projectsList[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projectsList.length - 1
      ? projectsList[currentIdx + 1]
      : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-panel__header">
          <div className="modal-panel__meta">
            <span className="modal-panel__num">Project {project.number}</span>
            <span className="modal-panel__cat">{project.category}</span>
            <span className={`status-badge ${getStatusBadgeClass(project.status)}`}>
              {project.status}
            </span>
          </div>

          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="modal-panel__body">
          <div className="modal-panel__title-row">
            <h2 id="case-study-title" className="modal-panel__title">
              {project.title}
            </h2>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--rose btn--sm"
              >
                {project.liveLinkLabel ?? 'View Live Project'}
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          <div className="modal-panel__honesty">
            <Info size={17} aria-hidden="true" />
            <p>{project.honestyNote}</p>
          </div>

          <div className="modal-panel__grid">
            <div className="modal-panel__block">
              <h3>Project Overview</h3>
              <p>{project.overview}</p>
            </div>
            <div className="modal-panel__block modal-panel__block--tint">
              <h3>Business Scenario &amp; Context</h3>
              <p>{project.scenario}</p>
            </div>
          </div>

          <div className="modal-panel__visual">
            <div className="modal-panel__visual-head">
              <h3>Visual Preview &amp; Project Evidence</h3>
              <small>{project.visualCaption}</small>
            </div>
            <ProjectVisualPreview project={project} />
          </div>

          <div className="modal-panel__grid">
            <div className="modal-panel__block">
              <h3>Objectives</h3>
              <ul className="case-list">
                {project.objectives.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-panel__block">
              <h3>Tasks Performed</h3>
              <ul className="case-list">
                {project.tasksPerformed.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="modal-panel__grid">
            <div className="modal-panel__block">
              <h3>Deliverables</h3>
              <ul className="case-list">
                {project.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-panel__block">
              <h3>Key Learning Outcomes</h3>
              <ul className="case-list">
                {project.learningOutcomes.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="modal-panel__tags-row">
            <div>
              <h4>Tools Used</h4>
              <div className="modal-panel__chips">
                {project.toolsUsed.map((tool) => (
                  <span key={tool} className="tool-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4>Skills Demonstrated</h4>
              <div className="modal-panel__chips">
                {project.skillsDemonstrated.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="modal-panel__footer">
          {prevProject ? (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onSelectProject(prevProject)}
            >
              <ArrowLeft size={14} />
              Project {prevProject.number}
            </button>
          ) : (
            <span />
          )}

          {nextProject && (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onSelectProject(nextProject)}
            >
              Project {nextProject.number}
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
