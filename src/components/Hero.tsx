/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Linkedin, Instagram, Mail, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_BG_IMAGE } from '../data';

export default function Hero() {
  const scrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#projects');
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] md:min-h-screen bg-brand-light text-brand-light-text px-6 md:px-12 pt-32 pb-16 flex flex-col justify-between overflow-hidden light-section"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col justify-between flex-grow relative z-10">
        {/* Top watermark line */}
        <div className="flex justify-between items-center text-xs tracking-widest uppercase text-brand-light-muted font-mono">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            © Thabiso Graphics
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden sm:inline"
          >
            Est. 2018 / Global Studio
          </motion.span>
        </div>

        {/* Main Grid: overlapping text and image */}
        <div className="relative my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 pb-12">
          
          {/* Left Side: Social & Labels */}
          <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col justify-between h-full space-y-10 lg:space-y-0 lg:py-12 z-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="flex flex-col space-y-4"
            >
              <span className="font-mono text-xs text-brand-accent tracking-widest block">
                // DESIGN & TECHNOLOGY STUDIO
              </span>
              <p className="text-sm text-brand-light-muted max-w-xs leading-relaxed">
                Crafting premium visual brand systems and scalable custom software from first sketch to production deployment.
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
              className="flex items-center space-x-6"
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-light-text hover:text-brand-accent transition-all hover:scale-110 p-2 border border-brand-light-text/10 rounded-full hover:border-brand-accent/30 focus-visible:outline focus-visible:outline-brand-accent"
                aria-label="LinkedIn Profile"
                id="hero-social-linkedin"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-light-text hover:text-brand-accent transition-all hover:scale-110 p-2 border border-brand-light-text/10 rounded-full hover:border-brand-accent/30 focus-visible:outline focus-visible:outline-brand-accent"
                aria-label="Instagram Profile"
                id="hero-social-instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:thabisographics@gmail.com"
                className="text-brand-light-text hover:text-brand-accent transition-all hover:scale-110 p-2 border border-brand-light-text/10 rounded-full hover:border-brand-accent/30 focus-visible:outline focus-visible:outline-brand-accent"
                aria-label="Email Thabiso"
                id="hero-social-email"
              >
                <Mail size={18} />
              </a>
            </motion.div>
          </div>

          {/* Center / Right: Layered Image and Huge Name */}
          <div className="order-1 lg:order-2 lg:col-span-9 relative flex items-center justify-center lg:justify-end min-h-[40vh] sm:min-h-[50vh] lg:min-h-[65vh]">
            
            {/* Overlapping Background Portrait-Style Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-4/5 sm:w-2/3 lg:w-3/5 h-full max-h-[500px] lg:max-h-[600px] overflow-hidden rounded shadow-2xl grayscale contrast-115 mix-blend-multiply opacity-90 z-0"
            >
              <img
                src={HERO_BG_IMAGE}
                alt="Thabiso Graphics abstract studio textures"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* Soft tint overlay to ensure readability */}
              <div className="absolute inset-0 bg-brand-light/20 mix-blend-screen" />
            </motion.div>

            {/* Huge Display Heading */}
            <div className="relative w-full z-10 text-left lg:text-center select-none lg:pr-16 pointer-events-none">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="font-display text-[11vw] sm:text-[9vw] lg:text-[7.5vw] leading-[0.85] uppercase tracking-tighter text-brand-light-text drop-shadow-sm"
                id="hero-title"
              >
                Thabiso
                <br />
                <span className="text-transparent stroke-text">Graphics</span>
              </motion.h1>
            </div>
          </div>
        </div>

        {/* Bottom status line */}
        <div className="flex justify-between items-end border-t border-brand-light-text/10 pt-4 text-xs font-mono tracking-wider text-brand-light-muted">
          <div>
            <span className="text-brand-accent mr-2">//</span>
            DESIGN & TECHNOLOGY STUDIO / GLOBAL
          </div>
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ y: 3 }}
            className="flex items-center space-x-2 text-brand-light-text hover:text-brand-accent font-sans uppercase font-medium focus-visible:outline focus-visible:outline-brand-accent p-1"
            aria-label="Scroll to Projects"
            id="hero-scroll-btn"
          >
            <span>Scroll to work</span>
            <ArrowDown size={14} className="animate-bounce" />
          </motion.button>
        </div>
      </div>

      {/* Styled CSS helper for text outlining */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1.5px var(--color-brand-light-text);
          color: transparent;
        }
        @media (min-width: 768px) {
          .stroke-text {
            -webkit-text-stroke: 2px var(--color-brand-light-text);
          }
        }
      `}</style>
    </section>
  );
}
