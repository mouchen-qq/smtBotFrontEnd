import React, { Component } from 'react';
import Spinner from './Spinner';

interface ButtonProps {
  label?: string;
  size?: 'xl' | 'lg' | 'md' | 'sm';
  OtherClass?: string;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  icon?: string;
  children?: React.ReactNode; // Add children to the interface
}

const sizeClasses = {
  xl: 'px-6 py-3 text-xl',
  lg: 'px-5 py-3.5 text-lg',
  md: 'px-3 py-3 text-md',
  sm: 'px-2 py-1.5 text-sm',
};

const Button: React.FC<ButtonProps> = ({
  children,
  icon = '',
  size = 'md',
  loading = false,
  OtherClass = '',
  onClick,
  type = 'button',
  disabled = false,
}) => {
  const buttonClass = `
    rounded-xl outline-none text-sm flex items-center justify-center gap-2
    transition-all duration-300
    ${sizeClasses[size]} 
    ${OtherClass}
    ${loading || disabled ? 'disabled-btn-style cursor-not-allowed' : 'blue-btn-style'}
  `;

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={!loading && !disabled ? onClick : undefined}
      disabled={loading || disabled}
    >
      {loading ? (
        <Spinner ClassNames='w-5 h-5' />
      ) : (
        icon
      )}
      
      {children} 
    </button>
  );
};

export default Button;
