export type Language = 'en' | 'km';
export type ThemeMode = 'dark' | 'light';
export type ProjectFilter = 'all' | 'frontend' | 'backend' | 'fullstack' | 'ai';

export interface LocalizedText {
  en: string;
  km: string;
}

export interface LocalizedList {
  en: string[];
  km: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  iconKey: string;
  accent: 'blue' | 'violet' | 'cyan' | 'emerald' | 'amber';
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'database' | 'tools';
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: LocalizedText;
  category: LocalizedText;
  filters: ProjectFilter[];
  isFlagship?: boolean;
  status: 'completed' | 'in-development';
  statusLabel: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  architectureNote: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  technologies: string[];
  features: LocalizedList;
  inDevelopmentFeatures?: LocalizedList;
  githubUrl?: string;
  githubNote?: LocalizedText;
  liveDemoUrl?: string;
  liveDemoNote?: LocalizedText;
}

export interface CareerGoalItem {
  id: string;
  iconKey: 'fullstack' | 'engineering' | 'ai' | 'business';
  title: LocalizedText;
  description: LocalizedText;
}
