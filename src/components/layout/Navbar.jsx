import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  User, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Mail, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Download, 
  FileText 
} from 'lucide-react';
import Container from '../common/Container.jsx';
import Button from '../common/Button.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

export const NAV_LINKS = [
  { name: 'Home', href: '#home', id: 'home', icon: Home },
  { name: 'About', href: '#about', id: 'about', icon: User },
  { name: 'Skills', href: '#skills', id: 'skills', icon: Code2 },
  { name: 'Projects', href: '#projects', id: 'projects', icon: Briefcase },
  { name: 'Education', href: '#education', id: 'education', icon: GraduationCap },
  { name: 'Certificates', href: '#certificates', id: 'certificates', icon: Award },
  { name: 'Contact', href: '#contact', id: 'contact', icon: Mail }
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 1. Detect scroll position for sticky background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Active Section detection using IntersectionObserver + scroll threshold
  useEffect(() => {
    const sectionIds = NAV_LINKS.map(link => link.id);
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 3. Close mobile menu on Escape key or Resize to desktop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 4. Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Smooth scroll handler with offset for sticky navbar
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setActiveSection(targetId);
      setIsMobileMenuOpen(false);
    }
  };

  const handleResumeClick = () => {
    // Resume download handler - triggers real download of resume.pdf
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Nayana_Chaudhari_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <header className={`navbar-wrapper ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <Container size="xl" className="navbar-container">
          {/* Logo / Brand Initials */}
          <a 
            href="#home" 
            onClick={(e) => handleScrollTo(e, 'home')}
            className="navbar-brand"
            aria-label="Portfolio Home"
          >
            <div className="navbar-logo-icon" style={{ background: 'linear-gradient(135deg,#D6A85F,#C39247)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', flexShrink: 0 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '0.95rem', color: '#071311', letterSpacing: '-0.02em' }}>NC</span>
            </div>
            <div className="navbar-brand-text">
              <span className="brand-name" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', fontSize: '0.9rem' }}>THE DIGITAL</span>
              <span className="brand-role" style={{ color: '#D6A85F', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em', fontSize: '0.9rem' }}>&nbsp;ATELIER</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="navbar-desktop-nav" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const Icon = link.icon;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  <Icon size={15} className="nav-link-icon" />
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="nav-link-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Controls (Theme Toggle & Resume Button) */}
          <div className="navbar-actions">
            <button
              onClick={toggleTheme}
              className="navbar-theme-btn"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun size={18} className="theme-icon theme-sun" />
              ) : (
                <Moon size={18} className="theme-icon theme-moon" />
              )}
            </button>

            <Button
              variant="primary"
              size="sm"
              icon={<Download size={14} />}
              onClick={handleResumeClick}
              className="navbar-resume-btn"
            >
              Resume
            </Button>

            {/* Mobile Hamburger Button */}
            <button
              className="navbar-hamburger-btn"
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer & Backdrop Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mobile-backdrop"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="mobile-drawer"
              aria-label="Mobile Navigation"
            >
              <div className="mobile-drawer-header">
                <div className="navbar-brand">
                  <div className="navbar-logo-icon">
                    <Code2 size={18} />
                  </div>
                  <div className="navbar-brand-text">
                    <span className="brand-name">Nayana</span>
                    <span className="brand-dot">.</span>
                    <span className="brand-role">Dev</span>
                  </div>
                </div>

                <button
                  className="mobile-close-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="mobile-links-container">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  const Icon = link.icon;

                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleScrollTo(e, link.id)}
                      className={`mobile-nav-link ${isActive ? 'mobile-nav-link-active' : ''}`}
                    >
                      <div className="mobile-nav-link-content">
                        <Icon size={18} className="mobile-link-icon" />
                        <span>{link.name}</span>
                      </div>
                      {isActive && <div className="mobile-active-dot" />}
                    </a>
                  );
                })}
              </nav>

              {/* Mobile Footer Controls */}
              <div className="mobile-drawer-footer">
                <button
                  onClick={toggleTheme}
                  className="mobile-theme-row"
                  aria-label="Toggle theme"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#6366f1" />}
                    <span>Theme</span>
                  </div>
                  <span className="mobile-theme-badge">
                    {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </span>
                </button>

                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  icon={<FileText size={16} />}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleResumeClick();
                  }}
                >
                  Download Resume
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
