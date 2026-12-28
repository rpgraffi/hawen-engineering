import type { Lang } from '../i18n';

interface Article { slug: string; title: string; description: string; topic: string; order: number; Content: any }
const files = import.meta.glob<{ frontmatter: Omit<Article, 'slug' | 'Content'>; Content: any }>('./knowledge/*.md', { eager: true });
export const articles = (lang: Lang): Article[] => Object.entries(files)
  .filter(([file]) => file.endsWith(`.${lang}.md`))
  .map(([file, { frontmatter, Content }]) => ({ ...frontmatter, slug: file.split('/').pop()!.split('.')[0], Content }))
  .sort((a, b) => a.order - b.order);

export default {
  de: {
    title: 'Wissen rund um die FMEA | HAWEN Engineering', description: 'Praxisnahe Artikel zu FMEA-Moderation, Design-FMEA, Prozess-FMEA und Workshops. Kompakt, fundiert und für den Projektalltag geschrieben.',
    heading: 'FMEA-Wissen für die Praxis', lead: 'Kompakte Antworten auf Fragen, die in Projekten regelmäßig auftreten.', all: 'Alle Artikel', next: 'Weiterlesen',
    author: 'Redaktion: HAWEN Engineering', review: 'Fachlich geprüft durch Hariet Wennmacher',
  },
  en: {
    title: 'FMEA Knowledge and Articles | HAWEN Engineering', description: 'Practical articles on FMEA facilitation, design FMEA, process FMEA and workshops. Concise, sound and written for everyday engineering work.',
    heading: 'FMEA knowledge for everyday work', lead: 'Concise answers to questions that regularly arise in projects.', all: 'All articles', next: 'Read next',
    author: 'Edited by HAWEN Engineering', review: 'Expert review by Hariet Wennmacher',
  },
};
