import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Code2,
  ArrowUp,
  Mail,
  Heart,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import Container from '../common/Container.jsx';

/* ---- Navigation Links (mirrors Navbar) ---- */
const FOOTER_NAV = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Education',    href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact',      href: '#contact' },
];

/* ---- Inline GitHub SVG (lucide-react doesn't export Github) ---- */
const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

/* ---- Inline LinkedIn SVG ---- */
const LinkedInIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

/* ---- Smooth scroll helper ---- */
function scrollToSection(href) {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 80; // navbar height
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ---- Back-to-top visibility hook ---- */
function useShowBackTop(threshold = 400) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return show;
}

/* ===================================================================
   FOOTER COMPONENT
   =================================================================== */
export default function Footer() {
  const showBackTop = useShowBackTop();
  const shouldReduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });

  return (
    <>
      {/* ============================================================
          BACK-TO-TOP FLOATING BUTTON
         ============================================================ */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            key="back-top"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            transition={{ duration: 0.25 }}
            whileHover={shouldReduceMotion ? {} : { scale: 1.1, y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ============================================================
          MAIN FOOTER
         ============================================================ */}
      <footer className="site-footer">
        {/* Top decorative gradient bar */}
        <div className="footer-gradient-bar" aria-hidden="true" />

        <Container size="lg">
          {/* ── Top Grid: Brand | Nav | Social ── */}
          <div className="footer-top-grid">

            {/* Brand Column */}
            <div className="footer-brand-col">
              <div className="footer-logo-row">
                <div className="footer-logo-icon">
                  <Code2 size={18} />
                </div>
                <span className="footer-logo-name">Nayana<span className="footer-logo-dot">.</span>Dev</span>
              </div>

              <p className="footer-tagline">
                Full Stack Developer passionate about crafting scalable web applications, 
                exploring AI-driven solutions, and building immersive AR/VR experiences.
              </p>

              {/* Social Links */}
              <div className="footer-social-row">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="GitHub profile"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon size={18} />
                </a>
                <a
                  href="mailto:nayana.chaudhari.dev@example.com"
                  className="footer-social-link"
                  aria-label="Send email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="footer-nav-col">
              <h4 className="footer-col-title">Navigation</h4>
              <nav aria-label="Footer navigation">
                <ul className="footer-nav-list">
                  {FOOTER_NAV.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="footer-nav-link"
                        onClick={(e) => handleNavClick(e, href)}
                      >
                        <span className="footer-nav-arrow">›</span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Contact / CTA Column */}
            <div className="footer-contact-col">
              <h4 className="footer-col-title">Get In Touch</h4>

              <div className="footer-contact-items">
                <a href="mailto:nayana.chaudhari.dev@example.com" className="footer-contact-item">
                  <Mail size={15} className="footer-contact-icon" />
                  <span>nayana.chaudhari.dev@example.com</span>
                </a>
              </div>

              <div className="footer-cta-block">
                <Sparkles size={14} className="footer-cta-sparkle" />
                <p className="footer-cta-text">
                  Open to new opportunities, collaborations, and exciting projects.
                </p>
                <a
                  href="#contact"
                  className="footer-cta-btn"
                  onClick={(e) => handleNavClick(e, '#contact')}
                >
                  Let&apos;s Collaborate
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* ── Divider ── */}
          <div className="footer-divider" />

          {/* ── Bottom Bar ── */}
          <div className="footer-bottom-bar">
            <p className="footer-copyright">
              © {year}{' '}
              <strong>Nayana Chaudhari</strong>. Built with{' '}
              <Heart size={12} className="footer-heart-icon" aria-label="love" />{' '}
              using React &amp; Node.js.
            </p>

            <div className="footer-bottom-links">
              <span className="footer-tech-badge">React 19</span>
              <span className="footer-tech-badge">Vite 8</span>
              <span className="footer-tech-badge">Node.js</span>
              <span className="footer-tech-badge">MySQL</span>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
}
