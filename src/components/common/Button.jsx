import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

/**
 * Reusable Button Component with micro-interactions, variants, sizes and loading states.
 * Respects prefers-reduced-motion via Framer Motion's useReducedMotion hook.
 *
 * @param {'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'} variant
 * @param {'sm' | 'md' | 'lg'} size
 * @param {React.ReactNode} icon - Optional Lucide icon or element
 * @param {'left' | 'right'} iconPosition
 * @param {boolean} isLoading
 * @param {boolean} fullWidth
 * @param {boolean} disabled
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  isLoading = false,
  fullWidth = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  const variantClass = `ui-btn-${variant}`;
  const sizeClass    = `ui-btn-${size}`;
  const widthClass   = fullWidth ? 'ui-btn-full' : '';
  const loadingClass = isLoading ? 'ui-btn-loading' : '';

  const isInteractive = !disabled && !isLoading && !shouldReduceMotion;

  return (
    <motion.button
      type={type}
      whileHover={isInteractive ? { scale: 1.03, y: -1 } : {}}
      whileTap={isInteractive ? { scale: 0.97 } : {}}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`ui-btn ${variantClass} ${sizeClass} ${widthClass} ${loadingClass} ${className}`.trim()}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} className="animate-spin" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <span className="ui-btn-icon-left">{icon}</span>
          )}
          <span>{children}</span>
          {icon && iconPosition === 'right' && (
            <span className="ui-btn-icon-right">{icon}</span>
          )}
        </>
      )}
    </motion.button>
  );
}
