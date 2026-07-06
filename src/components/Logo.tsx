import React from 'react';

interface LogoProps {
  className?: string;
  scrolled?: boolean;
  size?: number;
}

export default function Logo({ className = 'h-8 w-8', scrolled = false, size }: LogoProps) {
  const fillClass = scrolled ? 'fill-brand-dark-text' : 'fill-brand-light-text';
  
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Orange Brand Accent Dot */}
      <circle cx="23" cy="28" r="9" className="fill-brand-accent" />
      
      {/* Top Horizontal Bar */}
      <path
        d="M 36 10 H 78 A 9 9 0 0 1 78 28 H 45 A 9 9 0 0 1 36 19 V 10 Z"
        className={`${fillClass} transition-colors duration-300`}
      />
      
      {/* Main Stem / Base */}
      <path
        d="M 54 36 V 72 A 9 9 0 0 1 36 72 V 45 A 9 9 0 0 1 45 36 H 54 Z"
        className={`${fillClass} transition-colors duration-300`}
      />
    </svg>
  );
}
