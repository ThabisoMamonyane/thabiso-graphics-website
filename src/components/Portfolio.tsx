/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project, Discipline } from '../types';
import SchoolMessengerMockup from './SchoolMessengerMockup';
import HarryPropertiesMockup from './HarryPropertiesMockup';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'All' | Discipline>('All');

  const filteredProjects = PROJECTS.filter(
    (project) => activeFilter === 'All' || project.discipline === activeFilter
  );

  return (
    <section
      id="projects"
      className="bg-brand-bg text-brand-dark-text py-24 md:py-36 px-6 md:px-12 border-t border-white/5 relative"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header: Eyebrow & Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs text-brand-accent uppercase tracking-widest mb-4"
            >
              // Projects
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-brand-dark-text"
              id="portfolio-title"
            >
              Selected Work
            </motion.h2>
          </div>

          {/* Premium Filter Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex items-center space-x-2 border border-white/5 bg-white/[0.02] p-1 rounded font-mono text-xs"
            id="portfolio-filters"
          >
            {(['All', 'Craft', 'Systems'] as const).map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 uppercase tracking-wider rounded transition-all duration-300 focus-visible:outline focus-visible:outline-brand-accent ${
                    isActive
                      ? filter === 'Systems'
                        ? 'bg-brand-accent-teal/20 text-brand-accent-teal border-brand-accent-teal/30'
                        : filter === 'Craft'
                        ? 'bg-brand-accent/20 text-brand-accent border-brand-accent/30'
                        : 'bg-white/10 text-brand-dark-text border-white/10'
                      : 'text-brand-dark-muted hover:text-brand-dark-text hover:bg-white/[0.02]'
                  }`}
                  id={`filter-btn-${filter.toLowerCase()}`}
                >
                  {filter}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16"
          id="project-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx: number) => {
              const isCraft = project.discipline === 'Craft';
              const accentColorClass = isCraft ? 'text-brand-accent' : 'text-brand-accent-teal';
              const borderAccentClass = isCraft ? 'bg-brand-accent' : 'bg-brand-accent-teal';

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (idx % 2) * 0.1 }}
                  key={project.id}
                  className="group relative flex flex-col focus-within:ring-1 focus-within:ring-brand-accent p-2 rounded"
                  id={`project-card-${project.id}`}
                >
                  {/* Aspect Ratio Box with Zoom-On-Hover Image or Interactive Mockup */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-white/[0.02] mb-6">
                    {project.id === 'p5' ? (
                      <div className="w-full h-full bg-[#EAF2FA] flex items-center justify-center p-3 relative overflow-hidden group/phone">
                        {/* Decorative background visual elements */}
                        <div className="absolute top-[-30px] left-[-30px] w-28 h-28 bg-[#3577F1]/5 rounded-full blur-xl pointer-events-none" />
                        <div className="absolute bottom-[-30px] right-[-30px] w-36 h-36 bg-[#C2482F]/5 rounded-full blur-xl pointer-events-none" />
                        
                        {/* Interactive Device */}
                        <div className="scale-[0.74] sm:scale-[0.82] md:scale-[0.85] origin-center transition-transform duration-500 group-hover/phone:scale-[0.88] cursor-default">
                          <SchoolMessengerMockup />
                        </div>
                        
                        {/* Interactive floating hint */}
                        <div className="absolute bottom-2.5 left-1/2 transform -translate-x-1/2 bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-[9px] font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5 shadow border border-white/10 opacity-70 group-hover/phone:opacity-100 transition-opacity">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                          Live Interactive Demo
                        </div>
                      </div>
                    ) : project.id === 'p1' ? (
                      <div className="w-full h-full bg-[#050B14] flex items-center justify-center p-3 relative overflow-hidden group/properties">
                        {/* Ambient decorative background glows */}
                        <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-[#EAB308]/5 rounded-full blur-2xl pointer-events-none" />
                        <div className="absolute bottom-[-25px] left-[-20px] w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
                        
                        {/* Interactive Device/Desktop Simulator */}
                        <div className="scale-[0.74] sm:scale-[0.82] md:scale-[0.85] origin-center transition-transform duration-500 group-hover/properties:scale-[0.88] cursor-default w-full">
                          <HarryPropertiesMockup />
                        </div>

                        {/* Interactive floating hint */}
                        <div className="absolute bottom-2.5 left-1/2 transform -translate-x-1/2 bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-[9px] font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5 shadow border border-white/10 opacity-70 group-hover/properties:opacity-100 transition-opacity z-20">
                          <span className="w-1.5 h-1.5 bg-[#EAB308] rounded-full animate-ping" />
                          Live Interactive Demo
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-center grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        
                        {/* Dark/Warm vignette overlay */}
                        <div className="absolute inset-0 bg-brand-bg/5 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
                      </>
                    )}
                    
                    {/* Meta floating tag */}
                    <div className="absolute top-4 right-4 flex items-center space-x-2 z-10">
                      <span className="bg-brand-bg/90 backdrop-blur-md px-3 py-1 text-[10px] tracking-widest uppercase rounded border border-white/5 font-mono text-brand-dark-text">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Text Details & Animated Underline */}
                  <div className="relative pb-4">
                    {/* Headline and tag container */}
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-brand-dark-text group-hover:text-brand-dark-text/90 transition-colors duration-200">
                        {project.title}
                      </h3>
                      
                      {/* Discipline specific tag */}
                      <span
                        className={`text-[10px] tracking-wider uppercase font-mono px-2 py-0.5 rounded border ${
                          isCraft
                            ? 'border-brand-accent/20 text-brand-accent bg-brand-accent/5'
                            : 'border-brand-accent-teal/20 text-brand-accent-teal bg-brand-accent-teal/5 font-mono'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-brand-dark-muted leading-relaxed font-sans max-w-lg mb-4">
                      {project.description}
                    </p>

                    {/* Metadata line */}
                    <div className="flex items-center space-x-4 text-[11px] font-mono tracking-widest text-brand-dark-muted">
                      <span>CLIENT: {project.client}</span>
                      <span>•</span>
                      <span className={accentColorClass}>{project.discipline.toUpperCase()}</span>
                    </div>

                    {/* Interactive underline that animates on hover */}
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />
                    <div
                      className={`absolute bottom-0 left-0 w-0 h-[1.5px] ${borderAccentClass} transition-all duration-500 ease-out group-hover:w-full`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
