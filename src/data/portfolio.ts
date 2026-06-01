import type { DesignWork, EducationItem, Project, SkillCategory } from '../types';

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'design', label: 'Design' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    items: ['Angular', 'React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'TypeScript'],
  },
  {
    title: 'Backend & APIs',
    items: ['REST APIs', 'JWT Authentication', 'OAuth', 'C#'],
  },
  {
    title: 'Development Practices',
    items: ['Agile Scrum', 'OOP', 'SOLID Principles', 'Clean Code', 'Unit Testing', 'Debugging'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'npm', 'MySQL', 'MongoDB'],
  },
];

export const projects: Project[] = [
  {
    id: 'monosid',
    title: 'MonoSid – Mental Health Companion Platform',
    role: 'Frontend & System Design Developer',
    description:
      'Designed a responsive mental health platform with AI-assisted support, robust dashboards, and a stable user experience for community wellbeing.',
    tech: ['Angular', 'React', 'REST APIs'],
    imageAlt: 'MonoSid project preview',
    imageSrc: new URL('../../Images/Mono Sid.png', import.meta.url).href,
    githubUrl: '#',
    liveDemoUrl: 'https://monosid.co.za',
    tags: ['Angular', 'React', 'API'],
  },
  {
    id: 'sneaky',
    title: 'Sneaky Clean – Home Services Booking App',
    role: 'Frontend Developer',
    description:
      'Created a polished home services booking interface with streamlined scheduling and a responsive user journey.',
    tech: ['React', 'TypeScript', 'Vite'],
    imageAlt: 'Sneaky Clean project preview',
    imageSrc: new URL('../../Images/Sneaky clean.png', import.meta.url).href,
    githubUrl: '#',
    liveDemoUrl: 'https://gentle-granita-48d7a2.netlify.app/',
    tags: ['React', 'Services', 'Design'],
  },
  {
    id: 'catering',
    title: 'Catering Services Website',
    role: 'Frontend Developer',
    description:
      'Built a vibrant catering site with menu highlights, booking prompts, and responsive design for food service customers.',
    tech: ['React', 'TypeScript', 'Vite'],
    imageAlt: 'Catering project preview',
    imageSrc: new URL('../../Images/Catering.png', import.meta.url).href,
    githubUrl: '#',
    liveDemoUrl: 'https://lustrous-dusk-fcd4e4.netlify.app/',
    tags: ['React', 'Food', 'Design'],
  },
  {
    id: 'event-management',
    title: 'Event Management Platform',
    role: 'Frontend Developer',
    description:
      'Published an event management web app with attendee reviews, event browsing, and a live demo link for easy access.',
    tech: ['React', 'TypeScript', 'Vite'],
    imageAlt: 'Event Management project preview',
    imageSrc: new URL('../../Images/Event.png', import.meta.url).href,
    githubUrl: '#',
    liveDemoUrl: 'https://v0-eventreviewplatform1013211-sigma.vercel.app/',
    tags: ['React', 'Event Management', 'Live Demo'],
  },
];

export const designPortfolio: DesignWork[] = [
  {
    title: 'Community Event Poster',
    category: 'Posters',
    description: 'A bold layout that balances typography and illustration for attention-grabbing local campaign pieces.',
  },
  {
    title: 'Startup Brand Identity',
    category: 'Branding',
    description: 'Visual identity system with a polished logo, color palette, and collateral assets.',
  },
  {
    title: 'Interface Concept',
    category: 'UI Designs',
    description: 'Modern app screens focused on clarity, accessibility, and micro-interactions.',
  },
  {
    title: 'Social Campaign Graphics',
    category: 'Social Media Graphics',
    description: 'Engaging social media layouts crafted to support online campaigns and brand engagement.',
  },
];

export const education: EducationItem[] = [
  {
    title: 'Diploma in Communication Networks',
    school: 'Walter Sisulu University',
    date: '2019 – 2022',
  },
  {
    title: 'Graphic Design',
    school: 'Netcampus',
    date: '2025 – 2026',
  },
];
