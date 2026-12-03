import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  BrainCircuit, 
  Glasses, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Award,
  Terminal
} from 'lucide-react';
import Container from '../common/Container.jsx';

export default function About() {
  const pillars = [
    {
      number: '01',
      title: 'Full-Stack Architecture',
      desc: 'Developing scalable React SPAs backed by robust Express microservices and ACID-compliant MySQL schemas.'
    },
    {
      number: '02',
      title: 'AI & Diagnostic Vision',
      desc: 'Conducting published academic research in automated medical diagnostics with deep convolutional neural networks.'
    },
    {
      number: '03',
      title: 'Spatial & Virtual Computing',
      desc: 'Creating immersive VR emergency evacuation simulations utilizing responsive physics and spatial audio.'
    }
  ];

  return (
    <section 
      id="about" 
      className="atelier-about-section"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0B2924',
        position: 'relative',
        borderTop: '1px solid rgba(214, 168, 95, 0.15)',
        borderBottom: '1px solid rgba(214, 168, 95, 0.15)',
        overflow: 'hidden'
      }}
      aria-label="About the Artisan"
    >
      {/* Background Architectural Watermark */}
      <div 
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-2%',
          top: '10%',
          fontFamily: 'var(--font-display)',
          fontSize: '14vw',
          color: 'rgba(214, 168, 95, 0.03)',
          fontWeight: 900,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 1
        }}
      >
        ATELIER
      </div>

      <Container size="xl">
        {/* Section Header with Editorial Meta */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span className="atelier-badge-pill">CHAPTER 01 &bull; MANIFESTO</span>
            <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(214, 168, 95, 0.2)' }} />
          </div>

          <h2 
            className="atelier-display-title"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: '#F4EFE6',
              margin: 0,
              maxWidth: '800px',
              fontWeight: 800
            }}
          >
            ENGINEERING PRECISION MEETS <span style={{ color: '#D6A85F' }}>CREATIVE RIGOR</span>
          </h2>
        </div>

        {/* Magazine-Style Editorial Split Layout */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'start'
          }}
        >
          {/* Left Column: Editorial Monograph & Quote */}
          <div>
            <blockquote 
              style={{
                margin: 0,
                padding: '0 0 2rem 0',
                borderBottom: '1px solid rgba(214, 168, 95, 0.2)'
              }}
            >
              <p 
                className="atelier-editorial-text"
                style={{
                  fontSize: 'clamp(1.25rem, 1.8vw, 1.6rem)',
                  color: '#F4EFE6',
                  lineHeight: 1.5,
                  margin: '0 0 1.5rem 0'
                }}
              >
                &ldquo;True digital craftsmanship does not choose between aesthetic delight and architectural robustness. 
                It achieves both by treating every line of code as deliberate design.&rdquo;
              </p>
              <cite 
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontStyle: 'normal',
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#D6A85F'
                }}
              >
                &mdash; Nayana Chaudhari, Master of Computer Applications
              </cite>
            </blockquote>

            <div style={{ marginTop: '2.5rem', color: '#E8DDCB', lineHeight: 1.8 }}>
              <p style={{ margin: '0 0 1.25rem 0' }}>
                With a specialized academic background in software engineering, distributed database systems, and modern web application frameworks, 
                I construct high-throughput applications that emphasize performance, safety, and visual distinction.
              </p>
              <p style={{ margin: 0 }}>
                My work spans responsive React SPAs, secure REST API microservices, normalized relational schemas, and exploratory machine learning 
                interfaces designed to solve tangible problems in healthcare and enterprise automation.
              </p>
            </div>
          </div>

          {/* Right Column: Three Architectural Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {pillars.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="atelier-card-frame interactive-item"
                style={{
                  padding: '1.75rem 2rem',
                  borderRadius: '6px',
                  display: 'flex',
                  gap: '1.5rem',
                  alignItems: 'flex-start'
                }}
              >
                <span 
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#D6A85F',
                    opacity: 0.85
                  }}
                >
                  {item.number}
                </span>

                <div>
                  <h3 
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.15rem',
                      color: '#F4EFE6',
                      margin: '0 0 0.5rem 0',
                      letterSpacing: '0.02em'
                    }}
                  >
                    {item.title}
                  </h3>
                  <p 
                    style={{
                      margin: 0,
                      color: '#E8DDCB',
                      fontSize: '0.925rem',
                      lineHeight: 1.6
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Verification Capsule */}
            <div 
              style={{
                marginTop: '1rem',
                padding: '1rem 1.5rem',
                borderRadius: '4px',
                background: 'rgba(18, 60, 53, 0.3)',
                border: '1px solid rgba(214, 168, 95, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <Terminal size={18} style={{ color: '#D6A85F', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: '#E8DDCB', fontFamily: 'var(--font-mono)' }}>
                ACCREDITATION: MCA Graduated &bull; IEEE Published Research &bull; Full-Stack Certified
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
