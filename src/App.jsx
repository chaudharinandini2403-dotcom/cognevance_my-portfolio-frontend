import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Hero from './components/sections/Hero.jsx';
import Footer from './components/layout/Footer.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import NotFound from './components/common/NotFound.jsx';
import AtelierCursor from './components/common/AtelierCursor.jsx';

// Dynamic code-splitting for below-the-fold sections
const About = lazy(() => import('./components/sections/About.jsx'));
const Skills = lazy(() => import('./components/sections/Skills.jsx'));
const Projects = lazy(() => import('./components/sections/Projects.jsx'));
const EducationExperience = lazy(() => import('./components/sections/EducationExperience.jsx'));
const Certificates = lazy(() => import('./components/sections/Certificates.jsx'));
const ContactForm = lazy(() => import('./components/sections/ContactForm.jsx'));

const SectionFallback = () => (
  <div
    style={{
      minHeight: '340px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#071311'
    }}
    aria-busy="true"
    aria-label="Loading section content"
  >
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem'
      }}
    >
      <div
        style={{
          width: '32px',
          height: '32px',
          border: '2px solid rgba(214, 168, 95, 0.2)',
          borderTopColor: '#D6A85F',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: '0.7rem',
          color: '#D6A85F',
          letterSpacing: '0.12em',
          textTransform: 'uppercase'
        }}
      >
        LOADING…
      </span>
    </div>
  </div>
);

export default function App() {
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    return path !== '/' && path !== '' && path !== '/index.html';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setIsNotFound(path !== '/' && path !== '' && path !== '/index.html');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateHome = () => {
    window.history.pushState(null, '', '/');
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      {/* Luxury magnetic cursor — desktop only, respects prefers-reduced-motion */}
      <AtelierCursor />

      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#071311'
        }}
      >
        <Navbar />

        <main style={{ flex: 1 }}>
          {isNotFound ? (
            <NotFound onNavigateHome={handleNavigateHome} />
          ) : (
            <>
              {/* Hero — eagerly loaded for instant FCP */}
              <Hero />

              {/* Below-the-fold sections — lazy code-split */}
              <Suspense fallback={<SectionFallback />}>
                <About />
                <Skills />
                <Projects />
                <EducationExperience />
                <Certificates />
                <ContactForm />
              </Suspense>
            </>
          )}
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}
