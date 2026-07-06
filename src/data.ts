/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, ServiceGroup } from './types';

export const HERO_BG_IMAGE = '/src/assets/images/thabiso_hero_bg_1783182389749.jpg';

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Tlotlego Harry Properties',
    category: 'Real Estate Platform',
    discipline: 'Systems',
    image: '/src/assets/images/tlotlego_harry_properties_hero_1783256591131.jpg',
    description: 'A premium real estate platform featuring curated listings, sleek search and advanced filtering interfaces, and seamless inquiry services for South Africa\'s leading estates.',
    year: '2025',
    client: 'Tlotlego Harry Properties'
  },
  {
    id: 'p2',
    title: 'Umemulo Ka Ayanda',
    category: 'Ceremony Stationery',
    discipline: 'Craft',
    image: '/src/assets/images/umemulo_ayanda_invitation_1783255712538.jpg',
    description: 'A deeply personalized, vibrant traditional coming-of-age ceremony invitation featuring a custom portrait and intricate South African geometric mandala patterns.',
    year: '2022',
    client: 'The Ngidi Family'
  },
  {
    id: 'p3',
    title: 'Maluti Jazz Festival',
    category: 'Posters & Collateral',
    discipline: 'Craft',
    image: '/src/assets/images/maluti_jazz_festival_poster_1783256004713.jpg',
    description: 'Vibrant promotional poster combining bold grotesque typography with stylized silhouettes of musicians and the majestic Maluti mountain peaks.',
    year: '2024',
    client: 'Maluti Arts Council'
  },
  {
    id: 'p4',
    title: 'Bantu Portal',
    category: 'Web App',
    discipline: 'Systems',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=600',
    description: 'A lightning-fast student tracking dashboard built with React, optimized for high load on low-bandwidth networks.',
    year: '2023',
    client: 'Bantu Tech Initiatives'
  },
  {
    id: 'p5',
    title: 'School Messenger',
    category: 'Mobile App',
    discipline: 'Systems',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=600',
    description: 'A premium, high-contrast school communication application used by parents, teachers, administrators, and learners to streamline updates.',
    year: '2024',
    client: 'Ziggy Preschool Group'
  },
  {
    id: 'p6',
    title: 'Lumina Content Engine',
    category: 'AI Automation',
    discipline: 'Systems',
    image: '/src/assets/images/lumina_automation_flow_1783254993754.jpg',
    description: 'An automated translation and formatting pipeline using Gemini models to distribute multilingual media assets.',
    year: '2025',
    client: 'Lumina Media Group'
  }
];

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    numeral: '01',
    title: 'Craft',
    discipline: 'Craft',
    subhead: 'Visual design that builds trust and looks intentional.',
    items: [
      {
        id: 'c1',
        name: 'Logo & Brand Identity Design',
        description: 'Original logos, type lockups, visual style guides, and collateral to establish a lasting brand presence.'
      },
      {
        id: 'c2',
        name: 'Posters & Print Collateral',
        description: 'Physical marketing items, exhibition guides, editorial layouts, and posters combining text and raw layout.'
      },
      {
        id: 'c3',
        name: 'Wedding & Ceremony Stationery',
        description: 'Bespoke, deeply personalized invitations, programs, and stationery for private and ceremonial milestones.'
      }
    ]
  },
  {
    numeral: '02',
    title: 'Systems',
    discipline: 'Systems',
    subhead: 'Software and automation built to actually get used.',
    items: [
      {
        id: 's1',
        name: 'Web Application Development',
        description: 'High-fidelity, responsive React websites and interfaces optimized for performance and screen-reader accessibility.'
      },
      {
        id: 's2',
        name: 'Mobile Application Development',
        description: 'Lightweight native-feel mobile apps focused on intuitive thumb-zone layouts and clean information hierarchies.'
      },
      {
        id: 's3',
        name: 'AI-Powered Automation',
        description: 'Modern workspace workflow automations, scheduling, and custom API connections designed to eliminate paper waste.'
      }
    ]
  }
];
