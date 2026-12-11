import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  ListChecks,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { projectsList, type ProjectCaseStudy } from '../data/projects';
import { Link } from '../router';
import { BotanicalDivider } from './DecorativeElements';
import { getStatusBadgeClass } from './Portfolio';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import './ProjectCaseStudyPage.css';

interface ProjectCaseStudyPageProps {
  project: ProjectCaseStudy;
}

export const ProjectCaseStudyPage: React.FC<ProjectCaseStudyPageProps> = ({ project }) => {
  const currentIdx = projectsList.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? projectsList[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projectsList.length - 1
      ? projectsList[currentIdx + 1]
      : null;

  const processSteps = [
    `Clarify scope & context: ${project.scenario}`,
    ...project.tasksPerformed,
    `Verify deliverables against objectives (${project.deliverables.length} key outputs).`,
  ];

  return (
    <div className="subpage">
      {/* Editorial Case Study Header */}
      <section className="case-hero">
        <div className="container">
          <div className="case-hero__breadcrumb">
            <Link to="/portfolio" className="case-hero__back">
              <ArrowLeft size={16} />
              Back to All 12 Projects
            </Link>
          </div>

          <div className="case-hero__meta">
            <span className="case-hero__num">Project {project.number}</span>
            <span className="case-hero__cat">{project.category}</span>
            <span className={`status-badge ${getStatusBadgeClass(project.status)}`}>
              {project.status}
            </span>
          </div>

          <div className="case-hero__title-row">
            <h1 className="case-hero__title">{project.title}</h1>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--rose"
              >
                {project.liveLinkLabel ?? 'View Live Project'}
                <ExternalLink size={16} />
              </a>
            )}
          </div>

          <p className="case-hero__lead">{project.shortSummary}</p>

          <div className="case-hero__honesty">
            <Info size={18} aria-hidden="true" />
            <p>{project.honestyNote}</p>
          </div>
        </div>
      </section>

      {/* Main Case Study Body */}
      <section className="section subpage-band--white">
        <div className="container case-body">
          {/* 1. Project Overview & 2. Project Background / Client Brief */}
          <div className="case-two-col">
            <article className="case-block card">
              <span className="case-block__step">01 · Project Overview</span>
              <h2>Overview</h2>
              <p>{project.overview}</p>
            </article>

            <article className="case-block case-block--blush card">
              <span className="case-block__step">02 · Project Background / Brief</span>
              <h2>Scenario &amp; Context</h2>
              <p>{project.scenario}</p>
            </article>
          </div>

          {/* 3. Objective & 4. Tasks Performed */}
          <div className="case-two-col">
            <article className="case-block card">
              <span className="case-block__step">
                <Target size={14} aria-hidden="true" /> 03 · Objective
              </span>
              <h2>Key Objectives</h2>
              <ul className="case-list">
                {project.objectives.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="case-block card">
              <span className="case-block__step">
                <ListChecks size={14} aria-hidden="true" /> 04 · Tasks Performed
              </span>
              <h2>Actions &amp; Execution</h2>
              <ul className="case-list">
                {project.tasksPerformed.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* 5. Process and Workflow */}
          <article className="case-workflow card">
            <span className="case-block__step">05 · Process &amp; Workflow</span>
            <h2>Step-by-Step Workflow</h2>
            <ol className="case-workflow__steps">
              {processSteps.map((step, idx) => (
                <li key={idx}>
                  <span className="case-workflow__idx">{idx + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </article>

          {/* 6. Tools Used, 7. Deliverables, 8. Skills Demonstrated */}
          <div className="case-three-col">
            <article className="case-block card">
              <span className="case-block__step">
                <Wrench size={14} aria-hidden="true" /> 06 · Tools Used
              </span>
              <h3>Tools &amp; Platforms</h3>
              <div className="case-chips">
                {project.toolsUsed.map((tool) => (
                  <span key={tool} className="tool-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </article>

            <article className="case-block card">
              <span className="case-block__step">
                <Layers size={14} aria-hidden="true" /> 07 · Deliverables
              </span>
              <h3>Outputs &amp; Deliverables</h3>
              <ul className="case-list case-list--compact">
                {project.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="case-block card">
              <span className="case-block__step">
                <Sparkles size={14} aria-hidden="true" /> 08 · Skills Demonstrated
              </span>
              <h3>Skills Applied</h3>
              <div className="case-chips">
                {project.skillsDemonstrated.map((skill) => (
                  <span key={skill} className="case-skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </div>

          <BotanicalDivider />

          {/* 9. Visual Previews or Screenshots */}
          <article className="case-visual card">
            <div className="case-visual__head">
              <div>
                <span className="case-block__step">09 · Visual Previews &amp; Evidence</span>
                <h2>Project Preview</h2>
              </div>
              <small>{project.visualCaption}</small>
            </div>
            <ProjectVisualPreview project={project} />
          </article>

          {/* 10. Key Takeaways */}
          <article className="case-takeaways card">
            <span className="case-block__step">10 · Key Takeaways</span>
            <h2>What This Project Demonstrates</h2>
            <ul className="case-list">
              {project.learningOutcomes.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Next / Previous Case Study Navigation */}
          <nav className="case-pager" aria-label="Case study pagination">
            {prevProject ? (
              <Link to={`/portfolio/${prevProject.id}`} className="case-pager__link card">
                <ArrowLeft size={16} />
                <div>
                  <small>Previous Case Study</small>
                  <strong>
                    Project {prevProject.number}: {prevProject.title}
                  </strong>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/portfolio/${nextProject.id}`}
                className="case-pager__link case-pager__link--next card"
              >
                <div>
                  <small>Next Case Study</small>
                  <strong>
                    Project {nextProject.number}: {nextProject.title}
                  </strong>
                </div>
                <ArrowRight size={16} />
              </Link>
            ) : (
              <Link to="/portfolio" className="case-pager__link case-pager__link--next card">
                <div>
                  <small>Completed</small>
                  <strong>Back to Portfolio Gallery</strong>
                </div>
                <ArrowRight size={16} />
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
};
