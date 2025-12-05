import { LucideIcon } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  image: string;
  links: {
    demo?: string;
    github?: string;
  };
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Language' | 'Framework' | 'Tool' | 'Database' | 'AI';
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Specialty {
  title: string;
  icon: LucideIcon;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}