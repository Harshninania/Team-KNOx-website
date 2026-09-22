import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 
    'inline-flex items-center justify-center font-display uppercase tracking-wider ' +
    'transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent ' +
    'focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-accent text-background hover:bg-accent-muted border-2 border-accent hover:border-accent-muted font-bold shadow-[4px_4px_0px_0px_rgba(138,90,50,1)]',
    secondary: 'bg-surface text-text-primary hover:bg-neutral-800 border-2 border-neutral-700 font-semibold',
    outline: 'bg-transparent text-text-primary border-2 border-text-muted hover:border-text-primary hover:bg-text-primary hover:text-background font-semibold',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
