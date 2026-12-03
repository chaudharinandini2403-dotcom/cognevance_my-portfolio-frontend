import React from 'react';

/**
 * Reusable Container Component for responsive content centering & max-widths.
 * 
 * @param {'sm' | 'md' | 'lg' | 'xl' | 'full'} size - Max width constraint
 * @param {boolean} fluid - Full width without max-width limit
 * @param {string} className - Additional CSS classes
 * @param {React.ReactNode} children
 */
export default function Container({
  children,
  size = 'lg',
  fluid = false,
  className = '',
  ...props
}) {
  const sizeClass = fluid ? 'ui-container-full' : `ui-container-${size}`;

  return (
    <div className={`ui-container ${sizeClass} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
