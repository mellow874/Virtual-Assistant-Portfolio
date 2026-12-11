import React from 'react';
import { ArrowRight, Check, Code2, Sparkles, TrendingUp, Wrench } from 'lucide-react';
import {
  practicalExperienceTools,
  skillCategories,
  technicalBackgroundTools,
  toolsToDevelopFurther,
  type ToolReadinessLabel,
} from '../data/skillsAndTools';
import { Link } from '../router';
import { BotanicalDivider, PageHeroBanner } from './DecorativeElements';
import './SkillsAndTools.css';

const getReadinessBadgeClass = (label: ToolReadinessLabel): string => {
  switch (label) {
    case 'Practical Experience':
      return 'status-badge--experienced';
    case 'Familiar With':
      return 'status-badge--completed';
    case 'Currently Learning':
      return 'status-badge--development';
  }
};

export const SkillsAndTools: React.FC = () => {
  return (
    <div className="subpage">
      <PageHeroBanner
        eyebrow="Capabilities & Platforms"
        badge="Honest Skill Levels"
        title="Skills & Tools"
        subtitle="A transparent overview of my administrative skills, practical VA tools, supporting technical background and tools I am actively developing further—without inflated claims."
      />

      {/* Core Skills */}
      <section className="section subpage-band--white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Core Capabilities</span>
            <h2 className="section-title">Virtual Assistant Skill Areas</h2>
            <p className="section-subtitle">
              Focused on reliable, everyday administrative, customer support and digital
              organisation tasks.
            </p>
          </div>

          <div className="skills-grid">
            {skillCategories.map((group) => (
              <article key={group.id} className="skill-card card">
                <h3>{group.title}</h3>
                <p className="skill-card__desc">{group.description}</p>
                <ul className="skill-card__list">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Check size={15} aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools with Practical Experience & Tools to Develop Further */}
      <section className="section subpage-band--blush">
        <div className="container">
          <div className="tools-section-grid">
            {/* Practical Experience */}
            <div className="tools-panel card">
              <div className="tools-panel__head">
                <span className="tools-panel__icon" aria-hidden="true">
                  <Wrench size={19} />
                </span>
                <div>
                  <span className="eyebrow">Core VA Toolkit</span>
                  <h2>Tools with Practical Experience</h2>
                  <p>
                    Platforms used across administrative tasks, workplace CRM updates and hands-on
                    practice projects.
                  </p>
                </div>
              </div>

              <ul className="tools-panel__list">
                {practicalExperienceTools.map((tool) => (
                  <li key={tool.id} className="tool-item">
                    <div className="tool-item__top">
                      <strong>{tool.name}</strong>
                      <span className={`status-badge ${getReadinessBadgeClass(tool.label)}`}>
                        {tool.label}
                      </span>
                    </div>
                    <p>{tool.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools to Develop Further */}
            <div className="tools-panel card">
              <div className="tools-panel__head">
                <span className="tools-panel__icon" aria-hidden="true">
                  <TrendingUp size={19} />
                </span>
                <div>
                  <span className="eyebrow">Continuous Growth</span>
                  <h2>Tools to Develop Further</h2>
                  <p>
                    Everyday office, cloud and communication tools I am actively strengthening
                    through structured practice.
                  </p>
                </div>
              </div>

              <ul className="tools-panel__list">
                {toolsToDevelopFurther.map((tool) => (
                  <li key={tool.id} className="tool-item">
                    <div className="tool-item__top">
                      <strong>{tool.name}</strong>
                      <span className={`status-badge ${getReadinessBadgeClass(tool.label)}`}>
                        {tool.label}
                      </span>
                    </div>
                    <p>{tool.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <BotanicalDivider />

          {/* Additional Technical & Digital Background */}
          <div className="tech-background card">
            <div className="tech-background__intro">
              <span className="eyebrow">
                <Code2 size={14} aria-hidden="true" />
                Supporting Technical Skills
              </span>
              <h2>Additional Technical &amp; Digital Background</h2>
              <p>
                My software development training includes working with modern web technologies.
                These are supporting technical skills that strengthen my digital confidence and
                troubleshooting—not my primary VA service offering.
              </p>
            </div>

            <div className="tech-background__grid">
              {technicalBackgroundTools.map((tech) => (
                <div key={tech.name} className="tech-pill">
                  <strong>{tech.name}</strong>
                  <span>{tech.context}</span>
                </div>
              ))}
            </div>

            <div className="tech-background__footer">
              <span className="tech-background__note">
                <Sparkles size={15} aria-hidden="true" />
                See how this technical background supports web &amp; e-commerce literacy in Project
                09.
              </span>
              <Link to="/portfolio/project-09-ecommerce-website" className="btn btn--secondary btn--sm">
                View Project 09 Case Study
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
