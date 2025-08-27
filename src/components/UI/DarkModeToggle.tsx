import React, { useState } from 'react';
import { Sun, Moon, Monitor, Check, ChevronDown } from 'lucide-react';
import { useDarkMode, Theme } from '../../hooks/useDarkMode';

interface DarkModeToggleProps {
  variant?: 'button' | 'dropdown';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export default function DarkModeToggle({ 
  variant = 'button', 
  size = 'md',
  showLabel = false,
  className = ''
}: DarkModeToggleProps) {
  const { theme, isDark, setTheme, toggleTheme } = useDarkMode();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const themeOptions: { value: Theme; label: string; icon: React.ComponentType<any>; description: string }[] = [
    {
      value: 'light',
      label: 'Light',
      icon: Sun,
      description: 'Light theme'
    },
    {
      value: 'dark',
      label: 'Dark',
      icon: Moon,
      description: 'Dark theme'
    },
    {
      value: 'system',
      label: 'System',
      icon: Monitor,
      description: 'Follow system preference'
    }
  ];

  const getCurrentIcon = () => {
    if (theme === 'system') return Monitor;
    return isDark ? Moon : Sun;
  };

  const getCurrentLabel = () => {
    const option = themeOptions.find(opt => opt.value === theme);
    return option?.label || 'Theme';
  };

  if (variant === 'dropdown') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          onBlur={() => setTimeout(() => setIsDropdownOpen(false), 150)}
          className={`
            ${sizeClasses[size]} 
            flex items-center justify-center
            bg-white dark:bg-gray-800 
            border border-gray-300 dark:border-gray-600
            rounded-lg shadow-sm
            hover:bg-gray-50 dark:hover:bg-gray-700
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            transition-all duration-200 ease-in-out
            ${showLabel ? 'px-3 space-x-2' : ''}
          `}
          aria-label={`Current theme: ${getCurrentLabel()}. Click to change theme.`}
          aria-expanded={isDropdownOpen}
          aria-haspopup="menu"
        >
          {React.createElement(getCurrentIcon(), { 
            className: `${iconSizes[size]} text-gray-700 dark:text-gray-300` 
          })}
          {showLabel && (
            <>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {getCurrentLabel()}
              </span>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </>
          )}
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
            <div className="py-1" role="menu">
              {themeOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = theme === option.value;
                
                return (
                  <button
                    key={option.value}
                    onClick={() => {
                      setTheme(option.value);
                      setIsDropdownOpen(false);
                    }}
                    className={`
                      w-full flex items-center px-3 py-2 text-sm
                      hover:bg-gray-100 dark:hover:bg-gray-700
                      focus:outline-none focus:bg-gray-100 dark:focus:bg-gray-700
                      transition-colors duration-150
                      ${isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}
                    `}
                    role="menuitem"
                    aria-label={`Switch to ${option.description}`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    <span className="flex-1 text-left">{option.label}</span>
                    {isSelected && <Check className="w-4 h-4 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Simple toggle button variant
  return (
    <button
      onClick={toggleTheme}
      className={`
        ${sizeClasses[size]} 
        ${className}
        flex items-center justify-center
        bg-white dark:bg-gray-800 
        border border-gray-300 dark:border-gray-600
        rounded-lg shadow-sm
        hover:bg-gray-50 dark:hover:bg-gray-700
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800
        transition-all duration-200 ease-in-out
        transform hover:scale-105 active:scale-95
        ${showLabel ? 'px-3 space-x-2' : ''}
      `}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode. Current mode: ${isDark ? 'dark' : 'light'}.`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative">
        {/* Sun icon */}
        <Sun 
          className={`
            ${iconSizes[size]} 
            absolute inset-0 text-yellow-500
            transition-all duration-300 ease-in-out
            ${isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}
          `} 
        />
        
        {/* Moon icon */}
        <Moon 
          className={`
            ${iconSizes[size]} 
            text-blue-400
            transition-all duration-300 ease-in-out
            ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}
          `} 
        />
      </div>
      
      {showLabel && (
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
}