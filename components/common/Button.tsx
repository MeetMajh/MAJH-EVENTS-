
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  leftIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  as?: React.ElementType;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', leftIcon, size = 'md', as: Component = 'button', className, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-900 disabled:opacity-50 disabled:pointer-events-none";

  const variantClasses = {
    primary: 'bg-brand-primary text-white hover:bg-brand-secondary focus:ring-brand-primary',
    secondary: 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600 focus:ring-neutral-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    ghost: 'bg-transparent text-brand-accent hover:bg-brand-primary/20 focus:ring-brand-accent'
  };

  const sizeClasses = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const finalClassName = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].filter(Boolean).join(' ');

  return (
    <Component className={finalClassName} {...props}>
      {leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
    </Component>
  );
};

export default Button;
