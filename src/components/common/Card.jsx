import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reusable Card Component with glassmorphism, variants, padding and hover animations.
 * Respects prefers-reduced-motion via Framer Motion's useReducedMotion hook.
 *
 * @param {'default' | 'glass' | 'gradient' | 'elevated'} variant
 * @param {boolean} hoverable - Subtle lift and border glow on hover
 * @param {'none' | 'sm' | 'md' | 'lg'} padding
 * @param {string} className
 * @param {React.ReactNode} children
 */
export default function Card({
  children,
  variant = 'default',
  hoverable = true,
  padding = 'md',
  className = '',
  onClick,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  const variantClass = `ui-card-${variant}`;
  const paddingClass = `ui-card-p-${padding}`;
  const hoverClass = hoverable ? 'ui-card-hover' : '';

  // When reduced motion is requested, skip all transform animations
  const hoverAnim = hoverable && !shouldReduceMotion ? { y: -5, scale: 1.01 } : {};
  const tapAnim   = hoverable && !shouldReduceMotion ? { scale: 0.985 } : {};

  return (
    <motion.div
      whileHover={hoverAnim}
      whileTap={tapAnim}
      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={onClick}
      className={`ui-card ${variantClass} ${paddingClass} ${hoverClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </motion.div>
  );
}
