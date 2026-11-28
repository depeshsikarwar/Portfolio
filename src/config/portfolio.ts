import type { NavItem, PortfolioConfig } from '@/types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'opensource', label: 'Open Source', href: '#opensource' },
  { id: 'experience', label: 'Timeline', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  name: 'Depesh Sikarwar',
  monogram: 'DS',
  headline: 'Computer Science Undergraduate',
  subheadline: 'Software Developer | Competitive Programmer | Open-Source Contributor',
  tagline: 'Building Software. Solving Problems. Exploring Technology.',
  location: 'India',
  intro:
    'I build practical software products, explore modern web technologies, solve challenging programming problems and contribute to open-source projects.',
  aboutParagraphs: [
    "I'm a Computer Science undergraduate focused on building practical software applications and improving my problem-solving abilities. I enjoy working across frontend and backend technologies, exploring software architecture and contributing to open-source projects.",
    'Competitive programming has helped me develop a structured approach to solving technical problems, while building projects allows me to turn ideas into working products.',
  ],
  coreFocus: [
    'Software Engineering',
    'Full-Stack Development',
    'Frontend & Backend Systems',
    'Competitive Programming',
    'Data Structures & Algorithms',
    'Open-Source Development',
  ],
  socials: {
    github: 'https://github.com/depeshsikarwar',
    linkedin: 'https://www.linkedin.com/in/depesh-sikarwar-46a41b382/',
    email: 'sikarwardepesh07@gmail.com',
    // Leave blank until an actual resume PDF is placed in public/resume/
    resumeUrl: '',
  },
  education: [
    {
      degree: 'B.Tech — Computer Science and Engineering (AI & ML)',
      institution: '',
      expectedGraduation: '',
      academicDetails: '',
    },
  ],
  // Leave empty until verified internships or employment are added
  experience: [],
  technicalActivities: [
    {
      title: 'ICPC Regionalist',
      category: 'Competitive Programming',
      detail: 'Qualified and competed at the ICPC Regional level in algorithmic problem solving.',
    },
    {
      title: 'Smart India Hackathon 2026 — Internal Selection Round',
      category: 'Hackathon',
      detail: 'Participated with Team NIRIKSHAN at Hi-Tech Institute of Engineering and Technology, Ghaziabad.',
    },
    {
      title: 'Open-Source Contributions',
      category: 'Open Source',
      detail: 'Contributed merged pull requests to devicons/devicon, techcsispit/event-board, and open-source repositories, alongside an open PR in IBM/zDNN.',
    },
    {
      title: 'Full-Stack & FinTech Engineering',
      category: 'Engineering',
      detail: 'Designed and built InterviewPilot and ARTHA, focusing on clean system architecture, APIs, and interactive user workflows.',
    },
  ],
  githubUsername: 'depeshsikarwar',
};
