import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { SkillsAndTools } from './components/SkillsAndTools';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { projectsList, type ProjectCaseStudy } from './data/projects';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#case-study/')) {
      const id = hash.replace('#case-study/', '');
      return projectsList.find((p) => p.id === id) ?? null;
    }
    return null;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#case-study/')) {
        const id = hash.replace('#case-study/', '');
        const match = projectsList.find((p) => p.id === id) ?? null;
        setSelectedProject(match);
      } else {
        setSelectedProject(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProject = (project: ProjectCaseStudy) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#case-study/${project.id}`);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#portfolio');
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>

      <Navbar onNavigate={() => setSelectedProject(null)} />

      <main id="main-content">
        <Hero onSelectProject={handleSelectProject} />
        <About />
        <Services />
        <Portfolio onSelectProject={handleSelectProject} />
        <SkillsAndTools />
        <Education />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
};

export default App;
