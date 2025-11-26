import React from 'react';

type BadgeVariant = 'solid' | 'outline' | 'subtle';
type ColorScheme = 'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'purple';

interface BadgeProps {
  variant?: BadgeVariant;
  colorScheme?: ColorScheme;
  children: React.ReactNode;
  className?: string;
}

const colorSchemes = {
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-200',
    solid: 'bg-blue-500 text-white',
  },
  green: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-200',
    solid: 'bg-green-500 text-white',
  },
  red: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-200',
    solid: 'bg-red-500 text-white',
  },
  yellow: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
    solid: 'bg-yellow-400 text-yellow-900',
  },
  gray: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    border: 'border-gray-200',
    solid: 'bg-gray-500 text-white',
  },
  purple: {
    bg: 'bg-purple-100',
    text: 'text-purple-800',
    border: 'border-purple-200',
    solid: 'bg-purple-500 text-white',
  },
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'subtle',
  colorScheme = 'blue',
  children,
  className = '',
}) => {
  const colors = colorSchemes[colorScheme] || colorSchemes.blue;
  
  const getVariantClasses = () => {
    switch (variant) {
      case 'solid':
        return `${colors.solid} border-transparent`;
      case 'outline':
        return `bg-transparent border ${colors.border} ${colors.text}`;
      case 'subtle':
      default:
        return `${colors.bg} ${colors.text} border ${colors.border}`;
    }
  };

  return (
    <span
      className={`inline-block px-2 py-1 text-xs font-medium rounded-md ${getVariantClasses()} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
