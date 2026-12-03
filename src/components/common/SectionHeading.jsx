import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable SectionHeading Component for consistent section typography, badges and gradient titles.
 * 
 * @param {string} badge - Optional pill badge label (e.g. "Services", "Portfolio")
 * @param {string} title - Main section title
 * @param {string} highlight - Text segment to highlight with brand gradient
 * @param {string} subtitle - Descriptive subtitle / paragraph
 * @param {'left' | 'center'} align - Heading alignment
 * @param {string} className
 */
export default function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  align = 'center',
  className = ''
}) {
  const alignClass = align === 'center' ? 'ui-section-heading-center' : 'ui-section-heading-left';

  return (
    <div className={`ui-section-heading ${alignClass} ${className}`.trim()}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          <span className="ui-section-badge">{badge}</span>
        </motion.div>
      )}

      <motion.h2 
        className="ui-section-title"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-gradient">{highlight}</span>
          </>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p 
          className="ui-section-subtitle"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
