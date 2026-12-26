import type { Lang } from '../i18n';

interface Article { slug: string; title: string; description: string; topic: string; order: number; Content: any }
const files = import.meta.glob<{ frontmatter: Omit<Article, 'slug' | 'Content'>; Content: any }>('./knowledge/*.md', { eager: true });
export const articles = (lang: Lang): Article[] => Object.entries(files)
  .filter(([file]) => file.endsWith(`.${lang}.md`))
  .map(([file, { frontmatter, Content }]) => ({ ...frontmatter, slug: file.split('/').pop()!.split('.')[0], Content }))
  .sort((a, b) => a.order - b.order);

export default {
  de: {
    title: 'Wissen rund um die FMEA | HAWEN Engineering', description: 'Praktische Artikel zu FMEA-Moderation, Design-FMEA, Prozess-FMEA und Workshops. Kurz, verständlich und für die tägliche Arbeit geschrieben.',
    heading: 'FMEA-Wissen für die Praxis', lead: 'Kurze Artikel zu Fragen, die in Projekten immer wieder auftauchen.', all: 'Alle Artikel', next: 'Weiterlesen',
    author: 'Redaktion: HAWEN Engineering', review: '[[Fachliche Prüfung durch Hariet Wennmacher steht aus]]',
  },
  en: {
    title: 'FMEA Knowledge and Articles | HAWEN Engineering', description: 'Practical articles on FMEA moderation, design FMEA, process FMEA and workshops. Short, clear and written for everyday engineering work.',
    heading: 'FMEA knowledge for everyday work', lead: 'Short articles on questions that come up in projects again and again.', all: 'All articles', next: 'Read next',
    author: 'Edited by HAWEN Engineering', review: '[[Expert review by Hariet Wennmacher is pending]]',
  },
};
