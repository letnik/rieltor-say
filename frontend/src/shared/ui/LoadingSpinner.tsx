'use client';

import React, { useEffect } from 'react';
import { BaseComponentProps } from '../types';
import { logFrontend } from '../logger';

interface LoadingSpinnerProps extends BaseComponentProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'white';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'primary',
  className = '',
}) => {
  useEffect(() => {
    logFrontend('info', 'ui', 'LoadingSpinner mounted');
    return () => {
      logFrontend('info', 'ui', 'LoadingSpinner unmounted');
    };
  }, []);

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  const colorClasses = {
    primary: 'border-blue-500',
    secondary: 'border-gray-500',
    white: 'border-white',
  };

  return (
    <div
      className={`animate-spin rounded-full border-b-2 ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      role="status"
      aria-label="Завантаження..."
    >
      <span className="sr-only">Завантаження...</span>
    </div>
  );
};

export default LoadingSpinner;
