/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Discipline = 'Craft' | 'Systems';

export interface Project {
  id: string;
  title: string;
  category: string;
  discipline: Discipline;
  image: string;
  description: string;
  year: string;
  client: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface ServiceGroup {
  numeral: string;
  title: string;
  discipline: Discipline;
  subhead: string;
  items: ServiceItem[];
}
