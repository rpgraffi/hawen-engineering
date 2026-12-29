export interface Section {
  title: string;
  id?: string;
  text?: string;
  list?: string[];
  cards?: [string, string][];
  steps?: [string, string][];
  table?: { head: string[]; rows: string[][]; plain?: boolean };
  person?: boolean;
  tint?: boolean;
  link?: [string, string];
}
export interface Topic {
  nav: string;
  short: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  photo?: string;
  sections: Section[];
  quote?: number;
  cases?: string[];
  faq: [string, string][];
  related: string[];
}
