import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  Calendar, 
  Eye, 
  X, 
  ExternalLink, 
  CheckCircle2, 
  BookOpen, 
  Trophy,
  ShieldCheck
} from 'lucide-react';
import Container from '../common/Container.jsx';
import { 
  CERTIFICATES_DATA, 
  ACHIEVEMENTS_DATA, 
  CERTIFICATE_CATEGORIES 
} from '../../data/certificatesData.js';

export default function Certificates() {
  const [activeTab, setActiveTab] = useState('All Credentials');
  const [selectedPreview, setSelectedPreview] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPreview(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedPreview ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedPreview]);

  const displayedCerts =
    activeTab === 'All Credentials'
      ? [...CERTIFICATES_DATA, ...ACHIEVEMENTS_DATA]
      : activeTab === 'Certificates'
      ? CERTIFICATES_DATA
      : ACHIEVEMENTS_DATA;

  const isAchievement = (item) => !!item.highlights;

  return (
    <section
      id="certificates"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0B2924',
        position: 'relative',
        borderTop: '1px solid rgba(214,168,95,0.15)',
        borderBottom: '1px solid rgba(214,168,95,0.15)',
        overflow: 'hidden'
      }}
      aria-label="Credentials and Achievements"
    >
      {/* Background watermark */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-1%',
          bottom: '5%',
          fontFamily: 'var(--font-display)',
          fontSize: '14vw',
          color: 'rgba(214,168,95,0.025)',
          fontWeight: 900,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 1
        }}
      >
        HONOR
      </div>

      <Container size="xl">
        {/* Editorial Section Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span className="atelier-badge-pill">CHAPTER 05 &bull; CREDENTIALS</span>
            <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(214,168,95,0.2)' }} />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem' }}>
            <div>
              <h2
                className="atelier-display-title"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#F4EFE6', margin: 0, fontWeight: 800 }}
              >
                THE ATELIER <span style={{ color: '#D6A85F' }}>HONOR LEDGER</span>
              </h2>
              <p className="atelier-editorial-text" style={{ color: '#E8DDCB', margin: '0.5rem 0 0 0', fontSize: '1.15rem' }}>
                Certifications, academic distinctions, and peer-reviewed research publications in formal recognition.
              </p>
            </div>

            {/* Filter Tab Switcher */}
            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                backgroundColor: 'rgba(7,19,17,0.5)',
                padding: '0.35rem',
                borderRadius: '8px',
                border: '1px solid rgba(214,168,95,0.2)'
              }}
            >
              {CERTIFICATE_CATEGORIES.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="interactive-item"
                  style={{
                    border: 'none',
                    background: activeTab === tab ? '#D6A85F' : 'transparent',
                    color: activeTab === tab ? '#071311' : '#E8DDCB',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Atelier Gallery Grid */}
        <AnimatePresence>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
              gap: '2rem'
            }}
          >
            {displayedCerts.map((item, idx) => {
              const achievement = isAchievement(item);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="atelier-card-frame interactive-item atelier-hover"
                  style={{ borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                  onClick={() => setSelectedPreview(item)}
                >
                  {/* Visual Preview Pane */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '4 / 3',
                      backgroundColor: '#071311',
                      overflow: 'hidden'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s cubic-bezier(0.2,0.8,0.2,1)'
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(7,19,17,0.9) 0%, rgba(7,19,17,0.05) 55%)',
                        pointerEvents: 'none'
                      }}
                    />

                    {/* Type badge */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.3rem 0.7rem',
                        borderRadius: '4px',
                        background: 'rgba(7,19,17,0.85)',
                        border: '1px solid rgba(214,168,95,0.3)',
                        backdropFilter: 'blur(6px)',
                        fontSize: '0.68rem',
                        fontFamily: 'var(--font-mono)',
                        color: achievement ? '#c0a060' : '#D6A85F',
                        letterSpacing: '0.06em'
                      }}
                    >
                      {achievement ? <Trophy size={12} /> : <ShieldCheck size={12} />}
                      {item.category}
                    </span>

                    {/* Eye hover indicator */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '1rem',
                        right: '1rem',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'rgba(214,168,95,0.15)',
                        border: '1px solid rgba(214,168,95,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Eye size={15} style={{ color: '#D6A85F' }} />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3
                        style={{
                          margin: '0 0 0.5rem 0',
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.05rem',
                          fontWeight: 700,
                          color: '#F4EFE6',
                          lineHeight: 1.3
                        }}
                      >
                        {item.title}
                      </h3>
                      <p style={{ margin: '0 0 1rem 0', fontSize: '0.82rem', color: '#E8DDCB', lineHeight: 1.5 }}>
                        {item.issuer || item.organization}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderTop: '1px solid rgba(214,168,95,0.15)', paddingTop: '0.9rem' }}>
                      <Calendar size={13} style={{ color: '#D6A85F' }} />
                      <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#E8DDCB' }}>
                        {item.issueDate || item.date}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </AnimatePresence>
      </Container>

      {/* Credential Detail Modal */}
      <AnimatePresence>
        {selectedPreview && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              backgroundColor: 'rgba(7,19,17,0.88)',
              backdropFilter: 'blur(12px)'
            }}
            onClick={() => setSelectedPreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28 }}
              style={{
                width: '100%',
                maxWidth: '660px',
                maxHeight: '90vh',
                overflowY: 'auto',
                backgroundColor: '#0B2924',
                border: '1px solid rgba(214,168,95,0.4)',
                borderRadius: '10px',
                boxShadow: '0 30px 70px rgba(0,0,0,0.85)',
                padding: '2.25rem'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span className="atelier-badge-pill">
                  {isAchievement(selectedPreview) ? <Trophy size={12} /> : <ShieldCheck size={12} />}
                  &nbsp;{selectedPreview.category}
                </span>
                <button
                  onClick={() => setSelectedPreview(null)}
                  aria-label="Close credential preview"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(214,168,95,0.3)',
                    color: '#F4EFE6',
                    borderRadius: '50%',
                    width: '34px',
                    height: '34px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              {/* Certificate Image */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '4/3',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  marginBottom: '1.5rem',
                  border: '1px solid rgba(214,168,95,0.2)',
                  backgroundColor: '#071311'
                }}
              >
                <img
                  src={selectedPreview.image}
                  alt={selectedPreview.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <h3 className="atelier-display-title" style={{ fontSize: '1.4rem', color: '#F4EFE6', margin: '0 0 0.5rem 0' }}>
                {selectedPreview.title}
              </h3>
              <p style={{ margin: '0 0 0.3rem 0', color: '#D6A85F', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                {selectedPreview.issuer || selectedPreview.organization}
              </p>
              <p style={{ margin: '0 0 1.25rem 0', color: '#E8DDCB', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                {selectedPreview.issueDate || selectedPreview.date}
                {selectedPreview.credentialId && ` · Credential #${selectedPreview.credentialId}`}
              </p>

              <p style={{ color: '#E8DDCB', fontSize: '0.95rem', lineHeight: 1.7, margin: '0 0 1.5rem 0' }}>
                {selectedPreview.summary}
              </p>

              {/* Bullet highlights / skills */}
              {(selectedPreview.highlights || selectedPreview.skills) && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#D6A85F', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                    // Key Recognition Points
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {(selectedPreview.highlights || selectedPreview.skills).map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#F4EFE6', fontSize: '0.875rem' }}>
                        <CheckCircle2 size={14} style={{ color: '#D6A85F', flexShrink: 0, marginTop: '3px' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verification Link */}
              {selectedPreview.verificationUrl && (
                <a
                  href={selectedPreview.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-btn-magnetic atelier-btn-gold"
                  style={{ display: 'inline-flex' }}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={15} />
                </a>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
