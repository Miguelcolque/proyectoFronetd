// src/components/atoms/Input.tsx
import React from 'react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: string;
  error?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  prefix?: string | React.ReactNode;
}

const sizeClasses = {
  sm: 'px-2 py-1 text-sm',
  md: 'px-3 py-2 text-base',
  lg: 'px-4 py-3 text-lg',
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  size = 'md',
  className = '',
  prefix,
  ...props
}) => {
  const sizeClass = sizeClasses[size] || sizeClasses.md;
  const baseClasses = 'w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition';
  const errorClasses = error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : '';

  const inputElement = (
    <div className="relative flex items-center">
      {prefix && (
        <div className="absolute left-0 pl-3 pointer-events-none">
          {typeof prefix === 'string' ? (
            <span className="text-gray-500">{prefix}</span>
          ) : (
            prefix
          )}
        </div>
      )}
      <input
        className={`${baseClasses} ${sizeClass} ${errorClasses} ${
          props.disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
        } ${prefix ? 'pl-8' : ''}`}
        {...props}
      />
    </div>
  );

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {inputElement}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;