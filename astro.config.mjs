import { defineConfig } from 'astro/config';
import agents from './agents.js';

const intro = `# HAWEN Engineering

> Engineering consultancy of Hariet Wennmacher in Wangen im Allgäu, Germany. FMEA moderation, training and coaching, FMEDA, FTA, DRBFM, functional safety, production planning and requirements engineering. Online or on site, since 2010.

- Services: design and process FMEA, software FMEA, FMEA-MSR (monitoring and system response), AI-assisted FMEA preparation, supplier FMEA reviews, reverse FMEA, FMEDA, FTA, DFA (dependent failure analysis), DRBFM, functional and technical safety concepts, production planning for IATF 16949, requirements engineering, FMEA method training, FMEA moderator training, tool training for APIS IQ RM
- Standards: AIAG & VDA FMEA Handbook (2019), ISO 26262, IEC 61508, ISO/PAS 21448 (SOTIF), IATF 16949
- Languages of this site: German (default) and English (under /en)
- Contact: hariet.wennmacher@hawen-engineering.com, +49 170 831 2295
- The contact form has a captcha. To get in touch without it, use email or phone.
- Every page is also available as Markdown: add .md to its address.`;

export default defineConfig({
  site: 'https://www.hawen-engineering.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [agents({ intro, title: 'Pages (German and English)' })],
});
