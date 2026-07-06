/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Intro() {
  const scrollToPortfolio = (e: React.MouseEvent<HTMLButtonElement>) => {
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
      id="about"
      className="bg-brand-bg text-brand-dark-text py-24 md:py-36 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Section Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs text-brand-accent uppercase tracking-widest mb-10"
        >
          // Intro
        </motion.div>

        {/* Oversized Statement with rust-red key phrases */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-sans text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.2] text-brand-dark-text max-w-4xl"
            id="intro-headline"
          >
            I'm a{' '}
            <span className="text-brand-accent font-medium">one-person studio</span>{' '}
            who partners with clients to turn a brief into something finished — from a{' '}
            <span className="hover:text-brand-accent transition-colors duration-200">logo</span>{' '}
            to a{' '}
            <span className="text-brand-accent font-medium">working application</span>.{' '}
            I focus on clean design,{' '}
            <span className="text-brand-accent font-medium">dependable software</span>, and{' '}
            using{' '}
            <span className="text-brand-accent font-medium">AI tools to move fast</span>{' '}
            without cutting corners.
          </motion.h2>
        </div>

        {/* Grid for supporting paragraph and see my work button */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-6 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="md:col-span-8 lg:col-span-7"
          >
            <p className="text-brand-dark-muted text-base md:text-lg leading-relaxed font-sans max-w-xl">
              Operating globally, working since 2018 — no team, no hand-offs. 
              Every project, whether it's a poster, a wedding invitation suite, a mobile app, 
              or an AI automation, is handled personally from first sketch to final delivery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="md:col-span-4 lg:col-span-5 md:flex md:justify-end"
          >
            <button
              onClick={scrollToPortfolio}
              className="group inline-flex items-center space-x-3 px-6 py-4 border border-brand-dark-text/20 hover:border-brand-accent text-sm uppercase tracking-widest font-mono text-brand-dark-text hover:text-brand-accent transition-all duration-300 rounded focus-visible:outline focus-visible:outline-brand-accent focus-visible:outline-offset-4"
              id="intro-see-work-btn"
            >
              <span>See my Work</span>
              <ArrowUpRight
                size={16}
                className="transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 duration-300"
              />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
