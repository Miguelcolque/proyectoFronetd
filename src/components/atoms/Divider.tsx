// src/components/atoms/Divider.tsx
import React from 'react';

interface DividerProps {
  text?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const Divider: React.FC<DividerProps> = ({
  text,
  className = '',
  orientation = 'horizontal',
}) => {
  if (orientation === 'vertical') {
    return (
      <div 
        className={`inline-block h-full w-px bg-gray-300 mx-2 ${className}`}
        aria-orientation="vertical"
      />
    );
  }

  if (!text) {
    return <hr className={`border-t border-gray-200 my-4 ${className}`} />;
  }

  return (
    <div className={`relative my-4 ${className}`}>
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <div className="w-full border-t border-gray-300" />
      </div>
      <div className="relative flex justify-center">
        <span className="px-2 bg-white text-sm text-gray-500">
          {text}
        </span>
      </div>
    </div>
  );
};

export default Divider;