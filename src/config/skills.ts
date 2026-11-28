import type { SkillCategory } from '@/types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used for systems, competitive programming, and web development.',
    items: ['C++', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and interactive user interfaces.',
    items: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing server-side application logic and structured HTTP APIs.',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Modeling and querying document-oriented application data.',
    items: ['MongoDB'],
  },
  {
    id: 'fundamentals',
    title: 'Computer Science Fundamentals',
    description: 'Theoretical and algorithmic foundations applied to software engineering.',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Problem Solving',
      'Programming Fundamentals',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Version control, collaboration workflows, and development environment.',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];
