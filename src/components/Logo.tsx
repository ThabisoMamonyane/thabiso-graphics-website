import React from 'react';

interface LogoProps {
  className?: string;
  scrolled?: boolean;
  size?: number;
}

export default function Logo({ className = 'h-8 w-8', scrolled = false, size }: LogoProps) {
  // When scrolled is true, the navbar has a dark background.
  // To make the black part of the logo white while keeping the orange dot orange,
  // we invert the colors (black -> white, orange -> cyan) and then rotate the hue
  // by 180 degrees (cyan -> orange, white remains white).
  const filterStyle = scrolled ? { filter: 'invert(1) hue-rotate(180deg)' } : undefined;

  return (
    <img
      src="/Logo.png"
      alt="Thabiso Graphics Logo"
      className={`${className} object-contain transition-all duration-300`}
      style={{
        width: size,
        height: size,
        ...filterStyle,
      }}
    />
  );
}
