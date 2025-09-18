import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        {
          'bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800 text-white hover:from-gray-700 hover:via-gray-800 hover:to-gray-900 focus:ring-gray-500 shadow-lg shadow-gray-500/25 hover:shadow-xl hover:shadow-gray-500/40 dark:shadow-gray-400/25 dark:hover:shadow-gray-400/40': variant === 'primary',
          'bg-gradient-to-r from-white to-gray-100 text-gray-800 hover:from-gray-50 hover:to-gray-200 focus:ring-gray-500 dark:from-gray-800 dark:to-gray-700 dark:text-gray-100 dark:hover:from-gray-700 dark:hover:to-gray-600 shadow-md hover:shadow-lg dark:shadow-xl dark:hover:shadow-2xl': variant === 'secondary',
          'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 focus:ring-red-500 shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/40': variant === 'danger',
          'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 focus:ring-gray-500 dark:text-gray-300 dark:hover:from-gray-800 dark:hover:to-gray-700': variant === 'ghost',
          'px-3 py-2 text-sm rounded-lg': size === 'sm',
          'px-6 py-3 text-sm rounded-xl': size === 'md',
          'px-8 py-4 text-base rounded-xl': size === 'lg',
        },
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="-ml-1 mr-2 h-4 w-4 animate-spin text-white"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}