// src/components/atoms/Avatar.tsx
import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  name,
  size = 'md',
  className = '',
}) => {
  const sizeClass = sizeClasses[size] || sizeClasses.md;
  
  const getInitials = (fullName: string) => {
    if (!fullName) return '?';
    return fullName
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`rounded-full object-cover ${sizeClass} ${className}`}
      />
    );
  }

  if (name) {
    return (
      <div
        className={`rounded-full bg-blue-500 text-white flex items-center justify-center ${sizeClass} ${className}`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <div
      className={`rounded-full bg-gray-300 flex items-center justify-center ${sizeClass} ${className}`}
    >
      <span className="text-gray-500">?</span>
    </div>
  );
};

export default Avatar;