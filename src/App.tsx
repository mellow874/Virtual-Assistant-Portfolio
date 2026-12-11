import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { SkillsAndTools } from './components/SkillsAndTools';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { projectsList, type ProjectCaseStudy } from './data/projects';
import { Link, useRouter } from './router';

interface PageMeta {
  title: string;
  description: string;
}

const getPageMeta = (pathname: string, matchedProject?: ProjectCaseStudy): PageMeta => {
  if (matchedProject) {
    return {
      title: `Project ${matchedProject.number}: ${matchedProject.title} | Felicity Mncube`,
      description: matchedProject.shortSummary,
    };
  }

  switch (pathname) {
    case '/':
      return {
        title: 'Felicity Mncube | General Virtual Assistant Portfolio',
        description:
          'General Virtual Assistant | Administrative Support | Customer Support | Data Entry | Digital Organisation.',
      };
    case '/about':
      return {
        title: 'About Felicity Mncube | General Virtual Assistant',
        description:
          'Meet Felicity Mncube, a General Virtual Assistant with a background in software development, digital operations, documentation and administrative support.',
      };
    case '/services':
      return {
        title: 'Services | Felicity Mncube – General Virtual Assistant',
        description:
          'Practical General Virtual Assistant services including administrative support, email management, customer support, data entry, research, scheduling and CRM administration.',
      };
    case '/portfolio':
      return {
        title: 'Portfolio & Case Studies | Felicity Mncube',
        description:
          'Explore 12 transparent General Virtual Assistant case studies covering previous experience, practice projects, academic web work and planned projects.',
      };
    case '/skills-tools':
      return {
        title: 'Skills & Tools | Felicity Mncube – General Virtual Assistant',
        description:
          'Tools and capabilities across Calendly, Canva, HubSpot, Trello, Gmail, internal CRM workflows, office suites and supporting technical skills.',
      };
    case '/education':
      return {
        title: 'Education & Experience | Felicity Mncube',
        description:
          'Educational and workplace timeline for Felicity Mncube including Melsoft Academy and SkillHub International.',
      };
    case '/contact':
      return {
        title: 'Contact | Felicity Mncube – General Virtual Assistant',
        description:
          'Get in touch with Felicity Mncube for entry-level, remote and international General Virtual Assistant opportunities.',
      };
    default:
      return {
        title: 'Page Not Found | Felicity Mncube',
        description: 'Felicity Mncube General Virtual Assistant Portfolio.',
      };
  }
};

export const App: React.FC = () => {
  const { pathname, navigate } = useRouter();

  const caseStudyMatch = pathname.startsWith('/portfolio/')
    ? projectsList.find((p) => p.id === pathname.replace('/portfolio/', ''))
    : undefined;

  useEffect(() => {
    const meta = getPageMeta(pathname, caseStudyMatch);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [pathname, caseStudyMatch]);

  const handleSelectProject = (project: ProjectCaseStudy) => {
    navigate(`/portfolio/${project.id}`);
  };

  const renderPage = () => {
    if (pathname === '/') {
      return <Hero onSelectProject={handleSelectProject} />;
    }
    if (pathname === '/about') {
      return <About />;
    }
    if (pathname === '/services') {
      return <Services />;
    }
    if (pathname === '/portfolio') {
      return <Portfolio />;
    }
    if (pathname.startsWith('/portfolio/')) {
      if (caseStudyMatch) {
        return <ProjectCaseStudyPage project={caseStudyMatch} />;
      }
      return <Portfolio />;
    }
    if (pathname === '/skills-tools') {
      return <SkillsAndTools />;
    }
    if (pathname === '/education') {
      return <Education />;
    }
    if (pathname === '/contact') {
      return <Contact />;
    }

    return (
      <section className="section subpage subpage-band--cream">
        <div className="container" style={{ textAlign: 'center', paddingBlock: '3rem' }}>
          <span className="eyebrow">404</span>
          <h1 className="section-title">Page Not Found</h1>
          <p className="section-subtitle" style={{ marginInline: 'auto', marginBottom: '1.5rem' }}>
            The page you requested could not be found. Use the navigation above or return to the
            homepage.
          </p>
          <Link to="/" className="btn btn--primary">
            Back to Home
          </Link>
        </div>
      </section>
    );
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">{renderPage()}</main>

      <Footer />
    </div>
  );
};

export default App;
