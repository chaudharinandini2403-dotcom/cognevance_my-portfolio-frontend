import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ScrollReveal — wraps children in a Framer Motion whileInView animation.
 *
 * @param {'fadeUp' | 'fadeIn' | 'fadeLeft' | 'fadeRight' | 'scaleIn'} variant
 * @param {number}  delay     - stagger delay in seconds (default 0)
 * @param {number}  duration  - animation duration (default 0.55)
 * @param {string}  className - extra classes forwarded to the wrapper div
 * @param {string}  as        - HTML element to render (default 'div')
 */

const VARIANTS = {
  fadeUp: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.88 },
    visible: { opacity: 1, scale: 1 },
  },
};

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.55,
  className = '',
  as: Tag = 'div',
  ...rest
}) {
  // Respect the user's OS-level reduced-motion preference
  const shouldReduceMotion = useReducedMotion();

  const chosen = VARIANTS[variant] ?? VARIANTS.fadeUp;

  if (shouldReduceMotion) {
    // Render children instantly with no animation
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[Tag] ?? motion.div;

  return (
    <MotionTag
      className={className}
      variants={chosen}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/**
 * StaggerContainer — wraps a list of ScrollReveal children and
 * staggers their reveal automatically via Framer Motion variants.
 *
 * Usage:
 *   <StaggerContainer>
 *     <ScrollReveal><Card>…</Card></ScrollReveal>
 *     <ScrollReveal><Card>…</Card></ScrollReveal>
 *   </StaggerContainer>
 */
export function StaggerContainer({
  children,
  stagger = 0.1,
  delayChildren = 0.1,
  className = '',
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className} {...rest}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
