import React from 'react';

const LoadingSpinner = ({ size = 'md', fullPage = false }) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-16 w-16 border-4',
  }[size] || 'h-10 w-10 border-3';

  const spinner = (
    <div className="flex justify-center items-center">
      <div className={`animate-spin rounded-full ${sizeClasses} border-t-indigo-600 border-r-indigo-600 border-b-indigo-200 border-l-indigo-200`}></div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-white bg-opacity-75 z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default LoadingSpinner;