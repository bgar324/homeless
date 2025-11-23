import React from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  loading = false,
  type = 'button',
  fullWidth = false,
  icon,
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-medium rounded-xl
    transition-all duration-150 ease-out
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
    ${fullWidth ? 'w-full' : ''}
  `.trim().replace(/\s+/g, ' ');

  const variants = {
    primary: `
      bg-primary-600 text-white shadow-sm
      hover:bg-primary-700 hover:shadow-md hover:-translate-y-0.5
      active:translate-y-0 active:shadow-sm
      focus-visible:ring-primary-500
    `,
    secondary: `
      bg-sand-100 text-sand-900 shadow-xs
      hover:bg-sand-200 hover:shadow-sm hover:-translate-y-0.5
      active:translate-y-0 active:shadow-xs
      focus-visible:ring-sand-400
    `,
    outline: `
      border-2 border-sand-300 text-sand-700 bg-white shadow-xs
      hover:border-sand-400 hover:bg-sand-50 hover:shadow-sm
      active:bg-sand-100
      focus-visible:ring-sand-400
    `,
    ghost: `
      text-sand-700 bg-transparent
      hover:bg-sand-100 hover:text-sand-900
      active:bg-sand-200
      focus-visible:ring-sand-400
    `,
    danger: `
      bg-error-500 text-white shadow-sm
      hover:bg-error-600 hover:shadow-md hover:-translate-y-0.5
      active:translate-y-0 active:shadow-sm
      focus-visible:ring-error-500
    `,
    success: `
      bg-success-500 text-white shadow-sm
      hover:bg-success-600 hover:shadow-md hover:-translate-y-0.5
      active:translate-y-0 active:shadow-sm
      focus-visible:ring-success-500
    `,
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm min-h-[32px]',
    md: 'px-4 py-2.5 text-base min-h-[40px]',
    lg: 'px-6 py-3 text-lg min-h-[48px]',
    xl: 'px-8 py-4 text-xl min-h-[56px]',
  };

  const className = `${baseStyles} ${variants[variant]} ${sizes[size]}`.trim().replace(/\s+/g, ' ');

  const content = (
    <>
      {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
      {!loading && icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={className}
      aria-busy={loading}
    >
      {content}
    </button>
  );
}
