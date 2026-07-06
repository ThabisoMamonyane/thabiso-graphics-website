/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Instagram, Copy, Check, ArrowRight, Phone } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const emailAddress = 'thabisographics@gmail.com';
  const phoneNumber = '+27 73 127 5750';

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setPhoneCopied(true);
    setTimeout(() => setPhoneCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="bg-brand-bg text-brand-dark-text py-24 md:py-36 px-6 md:px-12 border-t border-white/5 relative"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Section Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs text-brand-accent uppercase tracking-widest mb-12"
        >
          // Contact
        </motion.div>

        {/* Master grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Large display header & description */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tighter leading-none"
              id="contact-title"
            >
              Let's build
              <br />
              <span className="text-brand-accent">something.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="text-brand-dark-muted font-sans text-base sm:text-lg leading-relaxed max-w-lg"
              id="contact-description"
            >
              Available for select design, development, and AI integration projects globally. Remote-friendly and highly collaborative.
            </motion.p>
          </div>

          {/* Interactive contact buttons & details */}
          <div className="lg:col-span-5 space-y-8 lg:pt-4">
            
            {/* Email Thabiso Button - Outlined, not filled (no large accent fills!) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            >
              <a
                href={`mailto:${emailAddress}`}
                className="group flex items-center justify-between w-full px-6 py-5 border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white transition-all duration-300 rounded font-mono uppercase tracking-widest text-sm focus-visible:outline focus-visible:outline-brand-accent focus-visible:outline-offset-4"
                id="contact-email-btn"
              >
                <span>Email Thabiso</span>
                <ArrowRight className="transform transition-transform group-hover:translate-x-2 duration-300" />
              </a>
            </motion.div>

            {/* Quick clipboard helper */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded font-mono text-xs"
            >
              <div className="flex flex-col">
                <span className="text-brand-dark-muted text-[10px] uppercase tracking-wider mb-1">
                  Or copy address
                </span>
                <span className="text-brand-dark-text select-all">{emailAddress}</span>
              </div>
              
              <button
                onClick={copyEmail}
                className="p-3 text-brand-dark-muted hover:text-brand-accent hover:bg-white/5 transition-all rounded focus-visible:outline"
                title="Copy to clipboard"
                aria-label="Copy email to clipboard"
                id="contact-copy-btn"
              >
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              </button>
            </motion.div>

            {/* Phone & WhatsApp helper */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded font-mono text-xs"
            >
              <div className="flex flex-col">
                <span className="text-brand-dark-muted text-[10px] uppercase tracking-wider mb-1">
                  Call or WhatsApp
                </span>
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                  className="text-brand-dark-text hover:text-brand-accent transition-colors select-all flex items-center space-x-1"
                >
                  <Phone size={12} className="text-brand-accent mr-1 inline" />
                  <span>{phoneNumber}</span>
                </a>
              </div>
              
              <button
                onClick={copyPhone}
                className="p-3 text-brand-dark-muted hover:text-brand-accent hover:bg-white/5 transition-all rounded focus-visible:outline"
                title="Copy phone to clipboard"
                aria-label="Copy phone number to clipboard"
                id="contact-phone-copy-btn"
              >
                {phoneCopied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              </button>
            </motion.div>

            {/* Social Follow-up list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
              className="flex items-center space-x-6 pt-4"
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-brand-dark-muted hover:text-brand-accent transition-colors focus-visible:outline p-1"
                id="contact-social-linkedin"
              >
                <Linkedin size={16} />
                <span className="font-mono text-xs">LinkedIn</span>
              </a>
              <span className="text-white/10">•</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-brand-dark-muted hover:text-brand-accent transition-colors focus-visible:outline p-1"
                id="contact-social-instagram"
              >
                <Instagram size={16} />
                <span className="font-mono text-xs">Instagram</span>
              </a>
              <span className="text-white/10">•</span>
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center space-x-2 text-sm text-brand-dark-muted hover:text-brand-accent transition-colors focus-visible:outline p-1"
                id="contact-social-email"
              >
                <Mail size={16} />
                <span className="font-mono text-xs">Email</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
