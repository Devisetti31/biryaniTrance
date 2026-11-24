import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

export const Button = ({
  variant = 'primary',
  size = 'md',
  to,
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const baseClasses =
    'btn-component inline-flex items-center justify-center gap-2 rounded-[8px] btn-type whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none';

  const variantClasses = {
    primary:
      'bg-[#DC2626] text-white hover:bg-[#B91C1C] active:bg-[#991B1B] shadow-xs',
    secondary:
      'bg-[#FFEDD5] text-[#292524] border border-[#FED7AA] hover:bg-[#FED7AA]',
    terracotta:
      'bg-[#F97316] text-white hover:bg-[#EA580C] active:bg-[#C2410C] shadow-xs',
    outline:
      'bg-transparent text-[#DC2626] border border-[#DC2626] hover:bg-[#DC2626] hover:text-white',
    ghost:
      'bg-transparent text-[#292524] hover:bg-[#FFEDD5]',
  };

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-[13px]',
    md: 'px-5 py-2.5 text-[14px]',
    lg: 'px-6 py-3 text-[14px]',
  };

  const combined = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${
    sizeClasses[size] || sizeClasses.md
  } ${fullWidth ? 'w-full' : ''} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combined} {...props}>
      {children}
    </button>
  );
};

export default Button;
