import { useState, useEffect, useRef } from 'react';

// Background layers
import { AuroraBackground } from './components/background/AuroraBackground';
import { DustCanvas } from './components/background/DustCanvas';

// Navigation & Layout Components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Project Modal
import { ProjectModal } from './components/portfolio/ProjectModal';

// Main Page Sections (All 12 Website Sections)
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Skills } from './sections/Skills/Skills';
import { FeaturedProjects } from './sections/Projects/FeaturedProjects';
import { SelectedWork } from './sections/Projects/SelectedWork';
import { Services } from './sections/Services/Services';
import { CreativeProcess } from './sections/Process/CreativeProcess';
import { Training } from './sections/Training/Training';
import { CallToAction } from './sections/CTA/CallToAction';
import { Contact } from './sections/Contact/Contact';

// Types
import { BehanceProject } from './types';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<BehanceProject | null>(null);
  const lastFocusedTriggerRef = useRef<HTMLElement | null>(null);

  const handleSelectProject = (project: BehanceProject, triggerEl?: HTMLElement | null) => {
    if (triggerEl) {
      lastFocusedTriggerRef.current = triggerEl;
    }
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setTimeout(() => {
      lastFocusedTriggerRef.current?.focus();
    }, 20);
  };

  // Active section scroll spy
  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const sections = [
        { id: 'home', nav: 'home' },
        { id: 'about', nav: 'about' },
        { id: 'skills', nav: 'skills' },
        { id: 'featured', nav: 'portfolio' },
        { id: 'portfolio', nav: 'portfolio' },
        { id: 'services', nav: 'services' },
        { id: 'process', nav: 'services' },
        { id: 'training', nav: 'services' },
        { id: 'contact', nav: 'contact' },
      ];
      const scrollPosition = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sections[i].nav);
          break;
        }
      }
    };

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Scroll reveal IntersectionObserver
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal-on-scroll:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
    }, 60);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-evergreen text-ivory font-body overflow-x-hidden">
      {/* ── Fixed Subtle Organic Background Layer (z-0 / z-1) ── */}
      <AuroraBackground />
      <DustCanvas />

      {/* ── Main Content & Glass Surfaces (z-10) ── */}
      <div className="relative z-10">
        <Navbar activeSection={activeSection} />

        <main>
          <Hero />
          <About />
          <Skills />
          <FeaturedProjects onSelectProject={handleSelectProject} />
          <SelectedWork onSelectProject={handleSelectProject} />
          <Services />
          <CreativeProcess />
          <Training />
          <CallToAction />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* ── Accessible Project Modal (z-50) ── */}
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
