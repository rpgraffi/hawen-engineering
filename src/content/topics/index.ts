import type { Lang } from '../../i18n';
import type { Topic } from './types';
import de from './de';
import en from './en';

export const arts: Record<string, string> = {
  'fmea-moderation': 'moderation', 'design-fmea': 'design', 'prozess-fmea': 'production', 'reverse-fmea': 'reverse', 'fmea-review': 'review',
  'software-fmea': 'software', 'fmea-msr': 'monitoring', 'ki-fmea': 'ai', 'fmea-tools': 'tool',
  'fmea-training': 'training', 'funktionale-sicherheit': 'safety', 'dfa': 'dependency', 'requirements-engineering': 'requirements',
};
const topics: Record<Lang, Record<string, Topic>> = { de, en };
export default topics;
