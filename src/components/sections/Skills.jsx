import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Server, 
  Database, 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Compass, 
  ShieldCheck 
} from 'lucide-react';
import Container from '../common/Container.jsx';

const SKILL_DISCIPLINES = [
  {
    id: 'frontend',
    title: 'Client Architecture',
    subtitle: 'High-Fidelity SPAs & Reactive State',
    skills: [
      { name: 'React 19', level: 'Architectural Mastery', tag: 'Core Framework' },
      { name: 'Modern JavaScript (ESNext)', level: 'Advanced', tag: 'Language' },
      { name: 'Framer Motion & UX Fluidity', level: 'Production Expert', tag: 'Animation Engine' },
      { name: 'Semantic HTML5 & Accessible CSS3', level: 'W3C Standard', tag: 'Foundations' },
      { name: 'Responsive Token Systems', level: 'Design Systems', tag: 'Architecture' }
    ]
  },
  {
    id: 'backend',
    title: 'Server Engineering',
    subtitle: 'Stateless Microservices & REST Gateways',
    skills: [
      { name: 'Node.js (ES Modules)', level: 'Advanced Runtime', tag: 'Runtime' },
      { name: 'Express 5 REST APIs', level: 'Production Ready', tag: 'API Gateway' },
      { name: 'Security Middlewares (Helmet/CORS)', level: 'Defense-in-Depth', tag: 'Security' },
      { name: 'Rate Limiting & DoS Mitigation', level: 'Traffic Control', tag: 'Reliability' },
      { name: 'Input Sanitization (express-validator)', level: 'Data Cleansing', tag: 'Validation' }
    ]
  },
  {
    id: 'database',
    title: 'Data Architecture',
    subtitle: 'Relational Schemas, Indexing & Pools',
    skills: [
      { name: 'MySQL 8 Relational Database', level: 'Production Architecture', tag: 'RDBMS' },
      { name: 'Connection Pooling (mysql2/promise)', level: 'High Concurrency', tag: 'Pooling' },
      { name: 'Parameterized Prepared Queries', level: 'Zero SQL Injection', tag: 'Security' },
      { name: 'B-Tree Indexing Strategy', level: 'Performance Tuning', tag: 'Optimization' },
      { name: 'DDL Migration & Automated Schemas', level: 'DevOps Ready', tag: 'Migrations' }
    ]
  },
  {
    id: 'devops',
    title: 'Tooling & Deployment',
    subtitle: 'Cloud CI/CD & Production Workflows',
    skills: [
      { name: 'Vite 8 Multi-Chunk Bundler', level: 'Rapid Sub-second Builds', tag: 'Tooling' },
      { name: 'Git & GitHub Versioning', level: 'Branching Workflows', tag: 'VCS' },
      { name: 'Vercel Edge & SPA Rewrites', level: 'Cloud Hosting', tag: 'PaaS' },
      { name: 'Render Cloud Web Services', level: 'Containerized Hosting', tag: 'Deployment' },
      { name: 'Cross-Browser Engine Compatibility', level: 'Gecko/WebKit/Blink', tag: 'QA' }
    ]
  }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const currentCategory = SKILL_DISCIPLINES.find((d) => d.id === activeCategory);

  return (
    <section 
      id="skills" 
      className="atelier-skills-section"
      style={{
        padding: '7rem 0',
        backgroundColor: '#071311',
        position: 'relative',
        overflow: 'hidden'
      }}
      aria-label="Technical Constellation"
    >
      {/* Background Constellation Ambient Glow */}
      <div 
        aria-hidden="true" 
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(18, 60, 53, 0.35) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />

      <Container size="xl">
        {/* Editorial Section Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span className="atelier-badge-pill">CHAPTER 02 &bull; ARSENAL</span>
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
                THE TECHNICAL <span style={{ color: '#D6A85F' }}>CONSTELLATION</span>
              </h2>
              <p 
                className="atelier-editorial-text"
                style={{
                  color: '#E8DDCB',
                  margin: '0.5rem 0 0 0',
                  fontSize: '1.15rem'
                }}
              >
                Categorized capabilities built through academic rigor and production implementations.
              </p>
            </div>

            {/* Category Selector Tabs */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                backgroundColor: 'rgba(11, 41, 36, 0.6)',
                padding: '0.35rem',
                borderRadius: '8px',
                border: '1px solid rgba(214, 168, 95, 0.25)'
              }}
            >
              {SKILL_DISCIPLINES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className="interactive-item"
                    style={{
                      border: 'none',
                      background: isActive ? '#D6A85F' : 'transparent',
                      color: isActive ? '#071311' : '#E8DDCB',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Constellation Canvas View */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch'
          }}
        >
          {/* Left Feature Column: Subtitle & Philosophy */}
          <div 
            className="atelier-card-frame"
            style={{
              padding: '2.5rem',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div 
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: '#D6A85F',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em'
                }}
              >
                // DISCIPLINE OVERVIEW
              </div>
              <h3 
                className="atelier-display-title"
                style={{
                  fontSize: '1.75rem',
                  color: '#F4EFE6',
                  margin: '0 0 1rem 0',
                  fontWeight: 700
                }}
              >
                {currentCategory?.title}
              </h3>
              <p 
                style={{
                  color: '#E8DDCB',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  margin: '0 0 1.5rem 0'
                }}
              >
                {currentCategory?.subtitle}. Every technology chosen is benchmarked for bundle efficiency, 
                maintainability, and enterprise compliance.
              </p>
            </div>

            <div 
              style={{
                borderTop: '1px solid rgba(214, 168, 95, 0.2)',
                paddingTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: '#D6A85F',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <ShieldCheck size={18} />
              <span>VERIFIED PRODUCTION GRADE</span>
            </div>
          </div>

          {/* Right Column: Interactive Constellation Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {currentCategory?.skills.map((skill, idx) => (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="atelier-card-frame interactive-item"
                    style={{
                      padding: '1.25rem 1.75rem',
                      borderRadius: '6px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'default',
                      transform: hoveredSkill === skill.name ? 'translateX(6px)' : 'none'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span 
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            color: '#D6A85F',
                            opacity: 0.7
                          }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 
                          style={{
                            margin: 0,
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1.05rem',
                            fontWeight: 600,
                            color: '#F4EFE6'
                          }}
                        >
                          {skill.name}
                        </h4>
                      </div>
                      <div 
                        style={{
                          fontSize: '0.8rem',
                          color: '#E8DDCB',
                          marginTop: '0.35rem',
                          fontFamily: 'var(--font-mono)',
                          opacity: 0.8
                        }}
                      >
                        {skill.level}
                      </div>
                    </div>

                    <span 
                      style={{
                        padding: '0.3rem 0.75rem',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(18, 60, 53, 0.4)',
                        border: '1px solid rgba(214, 168, 95, 0.25)',
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        color: '#D6A85F',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {skill.tag}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
