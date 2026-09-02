import {
  Globe,
  Server,
  Database,
  Smartphone,
  Code2,
  Palette,
  Briefcase,
  Star,
  Layers,
  Cpu,
  ShieldCheck,
  Terminal,
  Mail,
  Linkedin,
  Github,
  MapPin,
} from 'lucide-react';
import type {
  NavItem,
  Project,
  SkillCategory,
  TimelineItem,
  FocusArea,
  ContactInfoItem,
  SocialLink,
} from '@/types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Resume Builder',
    description:
      'Web application for crafting ATS-optimized resumes with modular sections, live editing preview, and instant client-side PDF compilation.',
    image: '/projectpics/portfolio.png',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    demo: 'https://ai-resume-builder-one-iotna.vercel.app/',
    code: 'https://github.com/waynepopi/ai-resume-builder',
  },
  {
    title: 'Stockwise Inventory System',
    description:
      'Full-stack inventory management platform featuring real-time stock levels, category management, low-stock threshold triggers, and audit logs.',
    image: '/projectpics/todo.png',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://ai-stock-managemenmt.vercel.app',
    code: 'https://github.com/waynepopi/ai-stock-management',
  },
  {
    title: 'Nova Tech E-Commerce',
    description:
      'Full-stack commerce storefront with dynamic product filtering, persistent cart state, responsive checkout flows, and database integration.',
    image: '/projectpics/weather.jpg',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    demo: 'https://nova-tech-ecommnerce.vercel.app',
    code: 'https://github.com/waynepopi/nova-tech-ecommerce',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    icon: Globe,
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5 / CSS3',
      'Framer Motion',
      'State Management',
    ],
  },
  {
    title: 'Backend & APIs',
    icon: Server,
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'REST APIs',
      'GraphQL',
      'JWT Authentication',
      'Serverless Functions',
    ],
  },
  {
    title: 'Database Architecture',
    icon: Database,
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Supabase',
      'Firebase',
      'Redis',
      'Prisma ORM',
    ],
  },
  {
    title: 'Mobile Development',
    icon: Smartphone,
    skills: [
      'React Native',
      'Expo',
      'Responsive Mobile UI',
      'Native Device APIs',
      'Progressive Web Apps (PWA)',
    ],
  },
  {
    title: 'DevOps & Tooling',
    icon: Code2,
    skills: [
      'Git & GitHub',
      'Docker',
      'Linux / Bash',
      'CI/CD Workflows',
      'Vite & Build Tools',
      'Postman API Testing',
    ],
  },
  {
    title: 'Design & Accessibility',
    icon: Palette,
    skills: [
      'Responsive Layouts',
      'Design Systems',
      'Figma',
      'Web Accessibility (WCAG)',
      'Core Web Vitals Optimization',
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    role: 'Software Systems Assistant',
    company: 'Civil Legacy',
    period: 'Present',
    icon: Briefcase,
    desc: 'Developing internal web applications, workflow automation, and data management systems supporting civil engineering projects.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    role: 'Software Systems Assistant',
    company: 'GreyBox Gaming',
    period: '2024',
    icon: Star,
    desc: 'Implemented interactive user interfaces, resolved cross-browser performance bottlenecks, and integrated backend API endpoints.',
    technologies: ['JavaScript', 'React', 'REST APIs', 'Tailwind CSS'],
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: 'Full-Stack Systems',
    description:
      'Building performant, type-safe web applications from robust relational databases to responsive frontend interfaces.',
    icon: Layers,
  },
  {
    title: 'Software Craft & Architecture',
    description:
      'Designing clean, maintainable modular codebases with emphasis on testability, reusability, and developer experience.',
    icon: Cpu,
  },
  {
    title: 'Performance & Optimization',
    description:
      'Minimizing network overhead, optimizing asset delivery, and maintaining sub-second load times across varying network speeds.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern Tooling & Workflows',
    description:
      'Automating development workflows with Git, continuous integration, typed APIs, and modern bundlers.',
    icon: Terminal,
  },
];

export const CONTACT_INFO_ITEMS: ContactInfoItem[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'waynepopy@gmail.com',
    href: 'mailto:waynepopy@gmail.com',
    linkAsSubtext: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/waynepopi',
    href: 'https://linkedin.com/in/waynepopi',
    linkAsSubtext: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/waynepopi',
    href: 'https://github.com/waynepopi',
    linkAsSubtext: true,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Zimbabwe',
    href: 'https://www.google.com/maps/place/Zimbabwe',
    linkAsSubtext: false,
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: Github, href: 'https://github.com/waynepopi', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/waynepopi', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:waynepopy@gmail.com', label: 'Email' },
];
