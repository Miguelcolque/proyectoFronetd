import React from 'react';

type AlertStatus = 'info' | 'warning' | 'success' | 'error';

interface AlertProps {
  status?: AlertStatus;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

const statusStyles = {
  info: {
    bg: 'bg-blue-50',
    borderColor: 'border-blue-400',
    textColor: 'text-blue-800',
    icon: 'ℹ️',
  },
  warning: {
    bg: 'bg-yellow-50',
    borderColor: 'border-yellow-400',
    textColor: 'text-yellow-800',
    icon: '⚠️',
  },
  success: {
    bg: 'bg-green-50',
    borderColor: 'border-green-400',
    textColor: 'text-green-800',
    icon: '✓',
  },
  error: {
    bg: 'bg-red-50',
    borderColor: 'border-red-400',
    textColor: 'text-red-800',
    icon: '✕',
  },
};

export const Alert: React.FC<AlertProps> = ({
  status = 'info',
  title,
  description,
  children,
  className = '',
}) => {
  const style = statusStyles[status] || statusStyles.info;

  return (
    <div
      className={`p-4 rounded-md border-l-4 ${style.bg} ${style.borderColor} ${style.textColor} ${className}`}
    >
      <div className="flex items-start">
        <span className="mr-2" aria-hidden="true">
          {style.icon}
        </span>
        <div>
          {title && <h3 className="font-bold mb-1">{title}</h3>}
          {description && <p className="text-sm">{description}</p>}
          {children}
        </div>
      </div>
    </div>
  );
};

export default Alert;
