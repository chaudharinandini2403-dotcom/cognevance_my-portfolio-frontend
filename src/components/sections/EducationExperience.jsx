import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  FlaskConical,
  Calendar, 
  MapPin, 
  ChevronDown,
  ChevronUp,
  CheckCircle2 
} from 'lucide-react';
import Container from '../common/Container.jsx';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../../data/timelineData.js';

const TAB_OPTIONS = ['All', 'Education', 'Experience & Research'];

export default function EducationExperience() {
  const [activeTab, setActiveTab] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const allItems = [
    ...EDUCATION_DATA.map(d => ({ ...d, _kind: 'education' })),
    ...EXPERIENCE_DATA.map(d => ({ ...d, _kind: d.type === 'research' ? 'research' : 'experience' }))
  ];

  const displayed =
    activeTab === 'All'
      ? allItems
      : activeTab === 'Education'
      ? allItems.filter(i => i._kind === 'education')
      : allItems.filter(i => i._kind !== 'education');

  const getIcon = (item) => {
    if (item._kind === 'education') return <GraduationCap size={18} />;
    if (item._kind === 'research') return <FlaskConical size={18} />;
    return <Briefcase size={18} />;
  };

  const getAccentColor = (item) => {
    if (item._kind === 'education') return '#D6A85F';
    if (item._kind === 'research') return '#7ec8c0';
    return '#a0cfb4';
  };

  const getLabel = (item) => {
    if (item._kind === 'education') return 'Education';
    if (item._kind === 'research') return 'Research';
    return 'Experience';
  };

  const getTitle = (item) =>
    item.degree || item.role || 'Entry';

  const getOrg = (item) =>
    [item.college, item.university, item.organization].filter(Boolean).join(' · ') || '';

  const getPeriod = (item) =>
    item.period || item.duration || '';

  const getLocation = (item) =>
    item.location || '';

  const getBullets = (item) =>
    item.coursework || item.projectParticipation || item.researchActivities || [];

  return (
    <section
      id="education"
      style={{
        padding: '7rem 0',
        backgroundColor: '#071311',
        position: 'relative',
        overflow: 'hidden'
      }}
      aria-label="Education and Experience"
    >
      {/* Background watermark */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-2%',
          top: '15%',
          fontFamily: 'var(--font-display)',
          fontSize: '14vw',
          color: 'rgba(214,168,95,0.025)',
          fontWeight: 900,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 1
        }}
      >
        VITA
      </div>

      <Container size="xl">
        {/* Editorial Section Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span className="atelier-badge-pill">CHAPTER 04 &bull; CURRICULUM VITAE</span>
            <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(214,168,95,0.2)' }} />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem' }}>
            <div>
              <h2
                className="atelier-display-title"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#F4EFE6', margin: 0, fontWeight: 800 }}
              >
                ACADEMIC <span style={{ color: '#D6A85F' }}>LINEAGE</span>
              </h2>
              <p className="atelier-editorial-text" style={{ color: '#E8DDCB', margin: '0.5rem 0 0 0', fontSize: '1.15rem' }}>
                A chronological record of academic formation, professional placements, and research initiatives.
              </p>
            </div>

            {/* Tab Switcher */}
            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                backgroundColor: 'rgba(11,41,36,0.6)',
                padding: '0.35rem',
                borderRadius: '8px',
                border: '1px solid rgba(214,168,95,0.25)'
              }}
            >
              {TAB_OPTIONS.map(tab => (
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
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical Numbered Timeline */}
        <div style={{ position: 'relative', paddingLeft: '3.5rem' }}>
          {/* Vertical connecting line */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '1.4rem',
              top: '2rem',
              bottom: '2rem',
              width: '1px',
              background: 'linear-gradient(to bottom, transparent 0%, rgba(214,168,95,0.4) 15%, rgba(214,168,95,0.4) 85%, transparent 100%)'
            }}
          />

          <AnimatePresence>
            {displayed.map((item, idx) => {
              const isExpanded = expandedId === item.id;
              const accent = getAccentColor(item);
              const bullets = getBullets(item);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  style={{ marginBottom: '2.25rem', position: 'relative' }}
                >
                  {/* Circle node on the line */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-2.1rem',
                      top: '1.4rem',
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      backgroundColor: accent,
                      boxShadow: `0 0 10px ${accent}66`,
                      border: `2px solid #071311`
                    }}
                  />

                  {/* Item Card */}
                  <div
                    className="atelier-card-frame interactive-item"
                    style={{ borderRadius: '6px', overflow: 'hidden' }}
                  >
                    {/* Always-visible Header */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        padding: '1.75rem 2rem',
                        display: 'flex',
                        gap: '1.5rem',
                        alignItems: 'flex-start',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                      aria-expanded={isExpanded}
                    >
                      {/* Numbered marker */}
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.6rem',
                          fontWeight: 800,
                          color: accent,
                          lineHeight: 1,
                          flexShrink: 0,
                          marginTop: '2px'
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div style={{ flex: 1 }}>
                        {/* Type label */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                          <span style={{ color: accent }}>{getIcon(item)}</span>
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.72rem',
                              color: accent,
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase'
                            }}
                          >
                            {getLabel(item)}
                          </span>
                        </div>

                        {/* Title */}
                        <h3
                          style={{
                            margin: '0 0 0.3rem 0',
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.2rem',
                            fontWeight: 700,
                            color: '#F4EFE6'
                          }}
                        >
                          {getTitle(item)}
                        </h3>

                        {/* Organisation */}
                        <p style={{ margin: '0 0 0.65rem 0', color: '#E8DDCB', fontSize: '0.9rem' }}>
                          {getOrg(item)}
                        </p>

                        {/* Period & Location chips */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                          {getPeriod(item) && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: '#E8DDCB', fontFamily: 'var(--font-mono)' }}>
                              <Calendar size={13} style={{ color: accent }} />
                              {getPeriod(item)}
                            </span>
                          )}
                          {getLocation(item) && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: '#E8DDCB', fontFamily: 'var(--font-mono)' }}>
                              <MapPin size={13} style={{ color: accent }} />
                              {getLocation(item)}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Expand chevron */}
                      <span style={{ color: '#D6A85F', flexShrink: 0, marginTop: '4px' }}>
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </button>

                    {/* Expandable detail panel */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div
                            style={{
                              padding: '0 2rem 2rem 5rem',
                              borderTop: '1px solid rgba(214,168,95,0.15)'
                            }}
                          >
                            <p style={{ color: '#E8DDCB', fontSize: '0.95rem', lineHeight: 1.7, margin: '1.25rem 0 1rem 0' }}>
                              {item.summary}
                            </p>

                            {bullets.length > 0 && (
                              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {bullets.map((point, pi) => (
                                  <li
                                    key={pi}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '0.75rem',
                                      color: '#F4EFE6',
                                      fontSize: '0.875rem',
                                      lineHeight: 1.55
                                    }}
                                  >
                                    <CheckCircle2 size={14} style={{ color: accent, flexShrink: 0, marginTop: '3px' }} />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            )}

                            {/* Technology chips for experience entries */}
                            {item.technologies && (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.25rem' }}>
                                {item.technologies.map(t => (
                                  <span
                                    key={t}
                                    style={{
                                      fontSize: '0.72rem',
                                      fontFamily: 'var(--font-mono)',
                                      color: '#D6A85F',
                                      backgroundColor: 'rgba(18,60,53,0.5)',
                                      border: '1px solid rgba(214,168,95,0.3)',
                                      padding: '0.25rem 0.6rem',
                                      borderRadius: '4px'
                                    }}
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
