/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-brand-bg min-h-screen font-sans selection:bg-brand-accent selection:text-white" id="portfolio-root">
      {/* Sticky, translucent Navigation Bar */}
      <Navbar />

      <main id="main-content">
        {/* Light warm off-white Hero section */}
        <Hero />

        {/* Dark About/Intro section */}
        <Intro />

        {/* Dark Services (Craft vs Systems) list */}
        <Services />

        {/* Dark Grid Portfolio of Selected Projects */}
        <Portfolio />

        {/* Dark Contact & Action prompt section */}
        <Contact />
      </main>

      {/* Minimal Footer with repeat nav and back-to-top */}
      <Footer />
    </div>
  );
}

