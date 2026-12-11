export type ProjectCategory =
  | 'All Work'
  | 'Logo Design'
  | 'Poster Design'
  | 'Social Media Design'
  | 'Thumbnail Design'
  | 'Promotional Graphics'
  | 'Photo Editing';

export type ProjectWorkType =
  | 'Personal Practice'
  | 'Learning Exercise'
  | 'Design Exploration';

export interface BehanceProject {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  workType: ProjectWorkType;
  behanceUrl: string;
  coverImage?: string;
  coverImageSrcSet?: string;
  description: string;
  tools: string[];
  featured: boolean;
  aspectRatio: 'wide' | 'tall' | 'square';
  gridSpan: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SoftwareProficiency {
  name: string;
  level: 'Advanced' | 'Intermediate';
  focus: string;
}

export interface SkillGroup {
  groupName: string;
  tagline: string;
  iconName: 'Layout' | 'PenTool' | 'Share2' | 'Image';
  skills: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TrainingItem {
  title: string;
  institution: string;
  location: string;
  batch: string;
  experienceNote: string;
  description: string;
  certificatePlaceholderNote: string;
}
