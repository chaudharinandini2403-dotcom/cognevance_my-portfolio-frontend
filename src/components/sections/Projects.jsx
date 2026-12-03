import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  Layers, 
  ArrowUpRight, 
  Sparkles, 
  X, 
  CheckCircle2, 
  Code2 
} from 'lucide-react';
import Container from '../common/Container.jsx';
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '../../data/projectsData.js';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((proj) => proj.category === activeCategory);

  return (
    <section 
      id="projects" 
      className="atelier-projects-section"
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#0B2924',
        position: 'relative',
        borderTop: '1px solid rgba(214, 168, 95, 0.15)',
        borderBottom: '1px solid rgba(214, 168, 95, 0.15)',
        overflow: 'hidden'
      }}
      aria-label="Editorial Selected Works"
    >
      <Container size="xl">
        {/* Editorial Section Header */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span className="atelier-badge-pill">CHAPTER 03 &bull; PORTFOLIO</span>
            <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(214, 168, 95, 0.2)' }} />
          </div>

          <div 
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem'
            }}
          >
            <div>
              <h2 
                className="atelier-display-title"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  color: '#F4EFE6',
                  margin: 0,
                  fontWeight: 800
                }}
              >
                SELECTED <span style={{ color: '#D6A85F' }}>WORKS</span>
              </h2>
              <p 
                className="atelier-editorial-text"
                style={{
                  color: '#E8DDCB',
                  margin: '0.5rem 0 0 0',
                  fontSize: '1.15rem'
                }}
              >
                Featured case studies in enterprise web applications, medical AI diagnostics, and immersive VR simulations.
              </p>
            </div>

            {/* Filter Pills */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                backgroundColor: 'rgba(7, 19, 17, 0.5)',
                padding: '0.35rem',
                borderRadius: '8px',
                border: '1px solid rgba(214, 168, 95, 0.2)'
              }}
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="interactive-item"
                    style={{
                      border: 'none',
                      background: isActive ? '#D6A85F' : 'transparent',
                      color: isActive ? '#071311' : '#E8DDCB',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetrical Editorial Showcase Layout */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2.5rem'
          }}
        >
          {filteredProjects.map((project, idx) => {
            const isFeatured = idx % 3 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="atelier-card-frame interactive-item atelier-hover"
                style={{
                  borderRadius: '8px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  gridColumn: isFeatured ? 'span 1' : 'span 1'
                }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Visual Header / Project Image */}
                <div 
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    backgroundColor: '#071311',
                    overflow: 'hidden'
                  }}
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)'
                    }}
                  />
                  <div 
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(7, 19, 17, 0.9) 0%, rgba(7, 19, 17, 0.1) 60%)',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Top Meta Tag */}
                  <div 
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <span 
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: '4px',
                        background: 'rgba(7, 19, 17, 0.85)',
                        border: '1px solid rgba(214, 168, 95, 0.3)',
                        backdropFilter: 'blur(6px)',
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        color: '#D6A85F',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Project Index Number */}
                  <span 
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem',
                      color: 'rgba(244, 239, 230, 0.7)',
                      background: 'rgba(7, 19, 17, 0.7)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px'
                    }}
                  >
                    № {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content Section */}
                <div 
                  style={{
                    padding: '2rem',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div 
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        marginBottom: '0.75rem'
                      }}
                    >
                      <h3 
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.25rem',
                          color: '#F4EFE6',
                          fontWeight: 700
                        }}
                      >
                        {project.title}
                      </h3>
                      <ArrowUpRight size={20} style={{ color: '#D6A85F', flexShrink: 0 }} />
                    </div>

                    <p 
                      style={{
                        color: '#E8DDCB',
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        margin: '0 0 1.5rem 0'
                      }}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div>
                    <div 
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.4rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid rgba(214, 168, 95, 0.15)'
                      }}
                    >
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span 
                          key={tech}
                          style={{
                            fontSize: '0.7rem',
                            fontFamily: 'var(--font-mono)',
                            color: '#E8DDCB',
                            backgroundColor: 'rgba(18, 60, 53, 0.4)',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '3px'
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Detailed Modal for Project Case Study */}
        <AnimatePresence>
          {selectedProject && (
            <div 
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                backgroundColor: 'rgba(7, 19, 17, 0.85)',
                backdropFilter: 'blur(10px)'
              }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                style={{
                  width: '100%',
                  maxWidth: '750px',
                  maxHeight: '90vh',
                  overflowY: 'auto',
                  backgroundColor: '#0B2924',
                  border: '1px solid rgba(214, 168, 95, 0.4)',
                  borderRadius: '8px',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
                  padding: '2.5rem'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <span className="atelier-badge-pill">{selectedProject.category}</span>
                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close Case Study"
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(214, 168, 95, 0.3)',
                      color: '#F4EFE6',
                      borderRadius: '50%',
                      width: '36px',
                      height: '36px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Project Image */}
                <div style={{ width: '100%', aspectRatio: '16 / 9', borderRadius: '6px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                  <img src={selectedProject.image} alt={selectedProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                <h3 className="atelier-display-title" style={{ fontSize: '1.75rem', color: '#F4EFE6', margin: '0 0 1rem 0' }}>
                  {selectedProject.title}
                </h3>

                <p style={{ color: '#E8DDCB', fontSize: '1rem', lineHeight: 1.7, margin: '0 0 1.5rem 0' }}>
                  {selectedProject.fullDescription || selectedProject.description}
                </p>

                {/* Key Architectural Highlights */}
                {selectedProject.highlights && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#D6A85F', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                      // Architectural Highlights
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#F4EFE6', fontSize: '0.9rem' }}>
                          <CheckCircle2 size={16} style={{ color: '#D6A85F', flexShrink: 0, marginTop: '3px' }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {selectedProject.technologies.map((t) => (
                    <span key={t} style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#D6A85F', backgroundColor: 'rgba(18, 60, 53, 0.6)', border: '1px solid rgba(214, 168, 95, 0.3)', padding: '0.35rem 0.75rem', borderRadius: '4px' }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Modal Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {selectedProject.liveUrl && (
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="atelier-btn-magnetic atelier-btn-gold">
                      <span>Launch Prototype</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="atelier-btn-magnetic atelier-btn-outline">
                      <span>View Source</span>
                      <Code2 size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
