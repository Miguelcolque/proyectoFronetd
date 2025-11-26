// src/components/atoms/IconButton.tsx
import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label: string;
  variant?: 'solid' | 'outline' | 'ghost';
  colorScheme?: 'blue' | 'green' | 'red' | 'gray';
  size?: 'sm' | 'md' | 'lg';
  isRound?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'p-1.5 text-sm',
  md: 'p-2 text-base',
  lg: 'p-3 text-lg',
};

const variantClasses = {
  solid: {
    blue: 'bg-blue-500 text-white hover:bg-blue-600',
    green: 'bg-green-500 text-white hover:bg-green-600',
    red: 'bg-red-500 text-white hover:bg-red-600',
    gray: 'bg-gray-500 text-white hover:bg-gray-600',
  },
  outline: {
    blue: 'border border-blue-500 text-blue-500 hover:bg-blue-50',
    green: 'border border-green-500 text-green-500 hover:bg-green-50',
    red: 'border border-red-500 text-red-500 hover:bg-red-50',
    gray: 'border border-gray-500 text-gray-500 hover:bg-gray-50',
  },
  ghost: {
    blue: 'text-blue-500 hover:bg-blue-50',
    green: 'text-green-500 hover:bg-green-50',
    red: 'text-red-500 hover:bg-red-50',
    gray: 'text-gray-500 hover:bg-gray-50',
  },
};

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  label,
  variant = 'solid',
  colorScheme = 'gray',
  size = 'md',
  isRound = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500';
  const sizeClass = sizeClasses[size] || sizeClasses.md;
  const variantClass = variantClasses[variant]?.[colorScheme] || variantClasses.solid.gray;
  const roundedClass = isRound ? 'rounded-full' : 'rounded-md';
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button
      type="button"
      className={`${baseClasses} ${sizeClass} ${variantClass} ${roundedClass} ${disabledClass} ${className}`}
      aria-label={label}
      {...props}
    >
      {icon}
    </button>
  );
};

export default IconButton;