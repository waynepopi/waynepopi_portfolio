import type { ElementType } from 'react';

export interface NavItem {
  label: string;
  id: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  demo: string;
  code: string;
}

export interface SkillCategory {
  title: string;
  icon: ElementType;
  skills: string[];
}

export interface TimelineItem {
  role: string;
  company: string;
  period: string;
  icon: ElementType;
  desc: string;
  technologies?: string[];
}

export interface FocusArea {
  title: string;
  description: string;
  icon: ElementType;
}

export interface ContactInfoItem {
  icon: ElementType;
  label: string;
  value: string;
  href: string;
  linkAsSubtext: boolean;
}

export interface SocialLink {
  icon: ElementType;
  href: string;
  label: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
