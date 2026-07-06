/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const footerLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer
      id="main-footer"
      className="bg-brand-bg text-brand-dark-muted px-6 md:px-12 pb-12 pt-8 border-t border-brand-hairline"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono">
        
        {/* Left: copyright and location details */}
        <div className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left gap-1">
          <span className="text-brand-dark-text">
            © {currentYear} Thabiso Graphics
          </span>
          <span className="hidden sm:inline text-white/10">|</span>
          <span>Crafting Design & Tech Since 2018</span>
        </div>

        {/* Right: navigation links and back-to-top button */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center space-x-6">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="hover:text-brand-dark-text transition-colors duration-200 focus-visible:outline"
                id={`footer-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <span className="text-white/10 hidden sm:inline">|</span>

          {/* Back to top anchor */}
          <button
            onClick={handleBackToTop}
            className="group flex items-center space-x-2 text-brand-dark-text hover:text-brand-accent transition-colors duration-200 focus-visible:outline p-1"
            aria-label="Back to top"
            id="footer-back-to-top"
          >
            <span>Back to top</span>
            <ArrowUp
              size={12}
              className="transform transition-transform group-hover:-translate-y-1 duration-300"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
