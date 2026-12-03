import React from 'react';
import { motion } from 'framer-motion';
import Container from './Container.jsx';
import Button from './Button.jsx';
import { Compass, Home, Briefcase, Mail, Download, ArrowLeft } from 'lucide-react';

/**
 * Custom 404 Page Component
 * Renders an on-brand recovery experience when visitors land on invalid routes.
 */
export default function NotFound({ onNavigateHome }) {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

  const handleGoHome = (e) => {
    e?.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.history.pushState(null, '', '/');
      window.location.href = '/';
    }
  };

  const handleNavigateSection = (hash) => {
    window.location.href = `/${hash}`;
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Nayana_Chaudhari_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="not-found-page-wrapper"
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        position: 'relative'
      }}
    >
      <Container size="md">
        <motion.div 
          className="not-found-card"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            background: 'var(--bg-glass, rgba(11, 41, 36, 0.75))',
            border: '1px solid rgba(214, 168, 95, 0.25)',
            borderRadius: '20px',
            padding: '4rem 2.5rem',
            textAlign: 'center',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4)'
          }}
        >
          {/* 404 Badge with Compass Icon */}
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1.2rem',
              borderRadius: '999px',
              background: 'rgba(214, 168, 95, 0.12)',
              border: '1px solid rgba(214, 168, 95, 0.3)',
              color: 'var(--accent-gold, #D6A85F)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              marginBottom: '1.5rem'
            }}
          >
            <Compass size={16} />
            <span>ERROR 404 • ROUTE NOT FOUND</span>
          </div>

          {/* Huge Gradient 404 Code */}
          <div 
            style={{
              fontSize: 'clamp(5rem, 15vw, 8.5rem)',
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.04em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-mono, monospace)',
              background: 'linear-gradient(135deg, #D6A85F 0%, #F4EFE6 50%, #123C35 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            404
          </div>

          <h1 
            style={{ 
              fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', 
              fontWeight: 700, 
              color: 'var(--text-main, #F4EFE6)',
              marginBottom: '1rem' 
            }}
          >
            Page Lost in Cyberspace
          </h1>

          <p 
            style={{ 
              maxWidth: '560px', 
              margin: '0 auto 2.5rem', 
              color: 'var(--text-muted, #94a3b8)', 
              lineHeight: 1.65,
              fontSize: '1rem'
            }}
          >
            The link you followed for <code style={{ color: 'var(--accent-gold, #D6A85F)', background: 'rgba(0,0,0,0.25)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>{currentPath || 'this route'}</code> does not exist, has been relocated, or is temporarily unavailable.
          </p>

          {/* Recovery Actions Group */}
          <div 
            style={{ 
              display: 'flex', 
              gap: '1rem', 
              justifyContent: 'center', 
              flexWrap: 'wrap',
              marginBottom: '2.5rem'
            }}
          >
            <Button
              variant="primary"
              size="lg"
              icon={<Home size={18} />}
              onClick={handleGoHome}
            >
              Back to Home
            </Button>

            <Button
              variant="secondary"
              size="lg"
              icon={<Briefcase size={18} />}
              onClick={() => handleNavigateSection('#projects')}
            >
              View Projects
            </Button>

            <Button
              variant="secondary"
              size="lg"
              icon={<Mail size={18} />}
              onClick={() => handleNavigateSection('#contact')}
            >
              Get in Touch
            </Button>
          </div>

          {/* Quick Helpful Sub-Links */}
          <div 
            style={{ 
              borderTop: '1px solid rgba(255, 255, 255, 0.08)', 
              paddingTop: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap',
              fontSize: '0.85rem',
              color: 'var(--text-muted, #94a3b8)'
            }}
          >
            <span>Need immediate details?</span>
            <button 
              onClick={handleDownloadResume} 
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'var(--accent-gold, #D6A85F)', 
                cursor: 'pointer', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.35rem',
                fontWeight: 600,
                textDecoration: 'underline'
              }}
            >
              <Download size={14} /> Download Resume
            </button>
            <span>•</span>
            <a 
              href="mailto:nayana.chaudhari.dev@example.com"
              style={{ color: 'var(--text-main, #F4EFE6)', textDecoration: 'none' }}
            >
              nayana.chaudhari.dev@example.com
            </a>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
