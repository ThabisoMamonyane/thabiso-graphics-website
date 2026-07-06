/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SERVICE_GROUPS } from '../data';

export default function Services() {
  return (
    <section
      id="services"
      className="bg-brand-bg text-brand-dark-text py-24 md:py-36 px-6 md:px-12 border-t border-white/5 relative"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs text-brand-accent uppercase tracking-widest mb-16 md:mb-24"
        >
          // Services
        </motion.div>

        {/* Master Column Grid for Craft and Systems */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {SERVICE_GROUPS.map((group, groupIdx) => {
            const isCraft = group.discipline === 'Craft';
            
            return (
              <div
                key={group.discipline}
                className={`flex flex-col justify-between ${
                  isCraft ? 'lg:border-r lg:border-white/5 lg:pr-12' : 'lg:pl-12'
                }`}
              >
                {/* Discipline Header */}
                <div className="mb-12">
                  {/* Big Outline Numerals */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    whileInView={{ opacity: 0.15, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: groupIdx * 0.1 }}
                    className={`text-[25vw] sm:text-[18vw] lg:text-[12vw] leading-none select-none tracking-tighter ${
                      isCraft
                        ? 'font-display craft-numeral-stroke'
                        : 'font-mono systems-numeral-stroke'
                    }`}
                  >
                    {group.numeral}
                  </motion.div>

                  {/* Discipline Title */}
                  <motion.div 
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="flex items-baseline space-x-4 mt-2 mb-4"
                  >
                    <span
                      className={`h-[1px] w-8 ${
                        isCraft ? 'bg-brand-accent' : 'bg-brand-accent-teal'
                      }`}
                    />
                    <h3
                      className={`text-3xl sm:text-4xl uppercase tracking-tight ${
                        isCraft ? 'font-display text-brand-dark-text' : 'font-mono text-brand-accent-teal'
                      }`}
                    >
                      {group.title}
                    </h3>
                  </motion.div>

                  {/* Subhead */}
                  <motion.p 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="text-brand-dark-muted font-sans text-lg leading-relaxed max-w-md"
                  >
                    {group.subhead}
                  </motion.p>
                </div>

                {/* Services Hairline-Divided List */}
                <div className="flex-grow space-y-0 border-t border-brand-hairline">
                  {group.items.map((item, itemIdx) => (
                    <motion.div
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: itemIdx * 0.08 }}
                      key={item.id}
                      className="group/item py-6 border-b border-brand-hairline flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 hover:bg-white/[0.01] px-2 -mx-2 transition-colors duration-200"
                    >
                      <div className="flex items-start space-x-4 max-w-lg">
                        {/* Bullet Number */}
                        <span
                          className={`font-mono text-xs mt-1 tracking-wider ${
                            isCraft ? 'text-brand-accent' : 'text-brand-accent-teal'
                          }`}
                        >
                          {group.numeral}.0{itemIdx + 1}
                        </span>
                        
                        <div>
                          {/* Item Title */}
                          <h4
                            className={`text-lg font-medium tracking-tight mb-2 transition-colors duration-200 ${
                              isCraft 
                                ? 'group-hover/item:text-brand-accent text-brand-dark-text' 
                                : 'group-hover/item:text-brand-accent-teal font-mono text-brand-dark-text'
                            }`}
                          >
                            {item.name}
                          </h4>
                          {/* Item Description */}
                          <p className="text-sm text-brand-dark-muted leading-relaxed font-sans">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Styled custom strokes for numerals */}
      <style>{`
        .brand-hairline {
          border-color: #2a2a2c;
        }
        .craft-numeral-stroke {
          -webkit-text-stroke: 1.5px var(--color-brand-accent);
          color: transparent;
        }
        .systems-numeral-stroke {
          -webkit-text-stroke: 1.5px var(--color-brand-accent-teal);
          color: transparent;
        }
        @media (min-width: 768px) {
          .craft-numeral-stroke {
            -webkit-text-stroke: 2px var(--color-brand-accent);
          }
          .systems-numeral-stroke {
            -webkit-text-stroke: 2px var(--color-brand-accent-teal);
          }
        }
      `}</style>
    </section>
  );
}
