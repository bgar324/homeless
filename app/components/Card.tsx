import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'elevated' | 'outline' | 'subtle';
}

export function Card({
  children,
  className = '',
  padding = 'lg',
  hover = false,
  onClick,
  variant = 'default',
}: CardProps) {
  const baseStyles = `
    bg-white rounded-2xl
    transition-all duration-200 ease-out
  `.trim().replace(/\s+/g, ' ');

  const variants = {
    default: 'border border-sand-200 shadow-soft',
    elevated: 'shadow-md border border-sand-100',
    outline: 'border-2 border-sand-300',
    subtle: 'bg-sand-50/50 border border-sand-100',
  };

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
    xl: 'p-8',
  };

  const hoverStyles = hover
    ? `
      cursor-pointer
      hover:shadow-lg hover:border-sand-300 hover:-translate-y-1
      active:translate-y-0 active:shadow-md
    `.trim().replace(/\s+/g, ' ')
    : '';

  const interactiveStyles = onClick
    ? `
      cursor-pointer
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2
    `.trim().replace(/\s+/g, ' ')
    : '';

  const combinedClassName = `
    ${baseStyles}
    ${variants[variant]}
    ${paddings[padding]}
    ${hoverStyles}
    ${interactiveStyles}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className={combinedClassName}
      >
        {children}
      </div>
    );
  }

  return <div className={combinedClassName}>{children}</div>;
}
