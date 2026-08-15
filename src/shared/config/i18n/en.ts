import type { Dictionary } from './types'

export const en: Dictionary = {
  nav: {
    experience: 'experience',
    projects: 'projects',
    skills: 'skills',
    contact: 'contact',
  },
  hero: {
    eyebrow: '$ whoami',
    headline: ['Frontend', 'interfaces', 'that hold up.'],
    subtitle:
      'Sarvarbek Berdiyev — Frontend Developer building with React, TypeScript and clean component architecture.',
    viewProjects: 'view projects',
    getInTouch: 'get in touch',
  },
  terminal: {
    whoamiOutput: 'Sarvarbek Berdiyev — Frontend Developer',
    statusOutput: 'open to frontend roles',
  },
  sections: {
    experience: 'experience',
    projects: 'projects',
    skills: 'skills',
    education: 'education',
  },
  experience: {
    anorbank: {
      role: 'Frontend Developer Intern',
      location: 'Hybrid',
      period: '07/2026 – Present',
      points: [
        'Developing the Anorshop e-commerce platform using React.js and TypeScript.',
        'Implementing Feature-Sliced Design (FSD) architecture to scale and structure the project efficiently.',
        'Integrating advanced API queries, data mutations, and robust state management using Zustand.',
        'Collaborating with senior developers to learn and apply industry best practices.',
      ],
    },
    itransition: {
      role: 'Frontend Developer Intern',
      location: 'Remote',
      period: '06/2026 – 07/2026',
      points: [
        'Built and optimized modern web interfaces using React.js and TypeScript.',
        'Developed full-stack features with React.js (frontend) and Express.js (backend).',
        'Translated Figma design systems into production-ready, responsive components.',
        'Wrote clean, maintainable code following best practices and code review standards.',
      ],
    },
  },
  projects: {
    'task-manager-bot': {
      description:
        'Personal Task Manager Telegram bot, deployed 24/7 on an Azure Ubuntu VM with PM2. Core CRUD operations, multi-step conversation states, and user statistics.',
      demoLabel: 'live demo →',
      githubLabel: 'github →',
    },
    rulda: {
      description:
        'Road traffic rules learning SPA with 100+ road signs and 600+ quiz questions. Firebase auth and realtime database, deployed on Netlify and indexed on Google.',
      demoLabel: 'live demo →',
      githubLabel: 'github →',
    },
    'portfolio-website': {
      description:
        'An earlier personal portfolio built with React and Tailwind CSS, with a working contact form wired up through EmailJS.',
      demoLabel: 'live demo →',
      githubLabel: 'github →',
    },
  },
  skills: {
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Tools & OS',
    },
  },
  education: {
    school21: {
      program: 'Software Engineering',
      period: '11/2025 – Present',
    },
    tift: {
      program: 'B.Sc. Computer Science',
      period: '09/2024 – Present',
    },
  },
  footer: {
    title: ["let's build", 'something.'],
  },
}
