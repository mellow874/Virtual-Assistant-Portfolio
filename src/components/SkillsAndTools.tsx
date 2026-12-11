import React from 'react';
import { ArrowRight, Check, Code2, Sparkles, Wrench } from 'lucide-react';
import {
  practicalExperienceTools,
  skillCategories,
  technicalBackgroundTools,
  type ToolItem,
  type ToolReadinessLabel,
} from '../data/skillsAndTools';
import { Link } from '../router';
import { BotanicalDivider, PageHeroBanner } from './DecorativeElements';
import './SkillsAndTools.css';

const getReadinessBadgeClass = (label: ToolReadinessLabel): string => {
  return label === 'Practical Experience'
    ? 'status-badge--experienced'
    : 'status-badge--completed';
};

const toolGroups: ToolItem['group'][] = [
  'Email, Scheduling & Collaboration',
  'Documents, Spreadsheets & Cloud',
  'CRM, Task & Design',
];

export const SkillsAndTools: React.FC = () => {
  return (
    <div className="subpage">
      <PageHeroBanner
        eyebrow="Capabilities & Platforms"
        badge="Practical & Workplace Experience"
        title="Skills & Tools"
        subtitle="An overview of my administrative skills, the office, communication and operations tools I have practical and workplace experience using, and my supporting technical background."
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

      {/* Tools with Practical & Work Experience */}
      <section className="section subpage-band--blush">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Wrench size={14} aria-hidden="true" />
              Core VA Toolkit
            </span>
            <h2 className="section-title">Tools with Practical &amp; Workplace Experience</h2>
            <p className="section-subtitle">
              Everyday office suites, cloud workspaces, scheduling platforms, communication tools and
              CRM systems used across workplace and practical tasks.
            </p>
          </div>

          <div className="tools-groups-grid">
            {toolGroups.map((groupName) => {
              const items = practicalExperienceTools.filter((t) => t.group === groupName);
              return (
                <div key={groupName} className="tools-panel card">
                  <div className="tools-panel__head">
                    <span className="tools-panel__icon" aria-hidden="true">
                      <Wrench size={18} />
                    </span>
                    <div>
                      <h3>{groupName}</h3>
                      <small>{items.length} tools</small>
                    </div>
                  </div>

                  <ul className="tools-panel__list">
                    {items.map((tool) => (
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
              );
            })}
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
