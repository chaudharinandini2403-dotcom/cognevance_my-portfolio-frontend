import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Download, 
  Sparkles, 
  ChevronDown, 
  Layers, 
  Terminal, 
  Database, 
  Cpu, 
  Globe 
} from 'lucide-react';
import Container from '../common/Container.jsx';

const ROLES = [
  'Full-Stack Architect',
  'Creative Systems Engineer',
  'React & Node Specialist',
  'MySQL & Data Strategist'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = ROLES[roleIndex];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length === fullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, isDeleting ? 40 : 90);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Nayana_Chaudhari_Atelier_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleScrollToProjects = () => {
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="atelier-hero-section atelier-grid-bg"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '6rem',
        paddingBottom: '4rem',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 80% 20%, rgba(18, 60, 53, 0.45) 0%, #071311 70%)'
      }}
      aria-label="Hero Introduction"
    >
      {/* Decorative Atelier Radial Glow & Architectural Lines */}
      <div 
        aria-hidden="true" 
        style={{
          position: 'absolute',
          top: '15%',
          right: '5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(214, 168, 95, 0.08) 0%, transparent 65%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div 
        aria-hidden="true" 
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '2%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(18, 60, 53, 0.3) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }}
      />

      <Container size="xl" style={{ position: 'relative', zIndex: 2 }}>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            alignItems: 'center',
            gap: '3.5rem'
          }}
        >
          {/* Left Column: Editorial Oversized Typography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Atelier Status Capsule */}
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="atelier-badge-pill">
                <span 
                  style={{ 
                    width: '7px', 
                    height: '7px', 
                    borderRadius: '50%', 
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 8px #10b981' 
                  }} 
                />
                THE DIGITAL ATELIER &bull; VOL. 2026
              </span>
            </div>

            {/* Oversized Name */}
            <h1 
              className="atelier-display-title"
              style={{
                fontSize: 'clamp(2.75rem, 6.5vw, 5.5rem)',
                fontWeight: 900,
                lineHeight: 1.02,
                color: '#F4EFE6',
                margin: 0,
                letterSpacing: '-0.02em'
              }}
            >
              NAYANA <br />
              <span 
                style={{
                  background: 'linear-gradient(135deg, #F4EFE6 0%, #D6A85F 70%, #C39247 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block'
                }}
              >
                CHAUDHARI
              </span>
            </h1>

            {/* Typewriter Role Line */}
            <div 
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(1rem, 1.8vw, 1.35rem)',
                color: 'var(--atelier-gold)',
                marginTop: '1.25rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Terminal size={18} style={{ color: 'var(--atelier-gold)' }} />
              <span>&gt; {displayText}</span>
              <span style={{ animation: 'blink 1s step-end infinite', color: '#F4EFE6' }}>|</span>
            </div>

            {/* Editorial Lead Paragraph */}
            <p 
              className="atelier-editorial-text"
              style={{
                color: '#E8DDCB',
                maxWidth: '560px',
                margin: '0 0 2.25rem 0',
                fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)',
                opacity: 0.92
              }}
            >
              Fusing refined editorial sensibilities with high-precision engineering. 
              Designing intuitive enterprise interfaces, scalable REST APIs, and resilient data architectures.
            </p>

            {/* Call to Actions */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center'
              }}
            >
              <button 
                onClick={handleScrollToProjects}
                className="atelier-btn-magnetic atelier-btn-gold"
                aria-label="Explore Selected Works"
              >
                <span>Explore Works</span>
                <ArrowRight size={17} />
              </button>

              <button 
                onClick={handleDownloadResume}
                className="atelier-btn-magnetic atelier-btn-outline"
                aria-label="Download Curriculum Vitae"
              >
                <Download size={16} />
                <span>Curriculum Vitae</span>
              </button>
            </div>

            {/* Micro Stats & Tech Pills */}
            <div 
              style={{
                marginTop: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                borderTop: '1px solid rgba(214, 168, 95, 0.2)',
                paddingTop: '1.5rem'
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: '#D6A85F' }}>04+</div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#E8DDCB', letterSpacing: '0.08em' }}>Core Disciplines</div>
              </div>
              <div style={{ width: '1px', height: '30px', backgroundColor: 'rgba(214, 168, 95, 0.2)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: '#D6A85F' }}>100%</div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#E8DDCB', letterSpacing: '0.08em' }}>Production Grade</div>
              </div>
              <div style={{ width: '1px', height: '30px', backgroundColor: 'rgba(214, 168, 95, 0.2)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: '#D6A85F' }}>ESM</div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#E8DDCB', letterSpacing: '0.08em' }}>Architecture</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Creative Asymmetrical Layered Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            {/* Atelier Luxury Border Frame */}
            <div 
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '430px',
                aspectRatio: '4 / 5',
                borderRadius: '8px',
                padding: '12px',
                background: 'linear-gradient(145deg, rgba(214, 168, 95, 0.3) 0%, rgba(18, 60, 53, 0.5) 100%)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 35px -5px rgba(214, 168, 95, 0.15)'
              }}
            >
              {/* Inner Image Container */}
              <div 
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  backgroundColor: '#0B2924'
                }}
              >
                <img 
                  src="/profile-avatar.svg" 
                  alt="Nayana Chaudhari - Software Engineer & Full-Stack Architect" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'contrast(1.05) brightness(0.95)',
                    transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)'
                  }}
                  className="atelier-hover"
                />

                {/* Subtle Editorial Grain and Gradient Overlay */}
                <div 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(7, 19, 17, 0.85) 0%, rgba(7, 19, 17, 0) 50%)',
                    pointerEvents: 'none'
                  }}
                />

                {/* Signature Tag bottom of frame */}
                <div 
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    left: '1.25rem',
                    right: '1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    zIndex: 3
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#D6A85F', fontWeight: 600 }}>Atelier Studio</span>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1rem', color: '#F4EFE6' }}>NAYANA CHAUDHARI</h3>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#E8DDCB' }}>№ 01</span>
                </div>
              </div>

              {/* Floating Technology Tag 1: Node & Express */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '-20px',
                  padding: '0.6rem 1rem',
                  borderRadius: '6px',
                  background: 'rgba(7, 19, 17, 0.92)',
                  border: '1px solid rgba(214, 168, 95, 0.4)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  color: '#F4EFE6',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                  zIndex: 4
                }}
              >
                <Cpu size={16} style={{ color: '#D6A85F' }} />
                <span>Node.js &bull; Express 5</span>
              </motion.div>

              {/* Floating Technology Tag 2: React 19 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                style={{
                  position: 'absolute',
                  bottom: '25px',
                  right: '-25px',
                  padding: '0.6rem 1rem',
                  borderRadius: '6px',
                  background: 'rgba(7, 19, 17, 0.92)',
                  border: '1px solid rgba(214, 168, 95, 0.4)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  color: '#F4EFE6',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                  zIndex: 4
                }}
              >
                <Database size={16} style={{ color: '#D6A85F' }} />
                <span>MySQL 8 &bull; React 19</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Editorial Scroll Invitation Indicator */}
        <div 
          style={{
            marginTop: '3.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          <span 
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#D6A85F',
              opacity: 0.8
            }}
          >
            DISCOVER THE ATELIER
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} style={{ color: '#D6A85F' }} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
