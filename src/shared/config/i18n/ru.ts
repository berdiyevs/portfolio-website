import type { Dictionary } from './types'

export const ru: Dictionary = {
  nav: {
    experience: 'опыт',
    projects: 'проекты',
    skills: 'навыки',
    contact: 'контакты',
  },
  hero: {
    eyebrow: '$ whoami',
    headline: ['Надёжные', 'frontend', 'интерфейсы.'],
    subtitle:
      'Сарварбек Бердиев — frontend-разработчик, работает с React, TypeScript и чистой архитектурой компонентов.',
    viewProjects: 'смотреть проекты',
    getInTouch: 'написать',
  },
  terminal: {
    whoamiOutput: 'Сарварбек Бердиев — Frontend-разработчик',
    statusOutput: 'открыт к frontend-вакансиям',
  },
  sections: {
    experience: 'опыт',
    projects: 'проекты',
    skills: 'навыки',
    education: 'образование',
  },
  experience: {
    anorbank: {
      role: 'Frontend-разработчик (стажёр)',
      location: 'Гибрид',
      period: '07/2026 – по настоящее время',
      points: [
        'Разрабатывает платформу электронной коммерции Anorshop на React.js и TypeScript.',
        'Внедряет архитектуру Feature-Sliced Design (FSD) для эффективной структуры и масштабирования проекта.',
        'Интегрирует сложные API-запросы, мутации данных и надёжное управление состоянием с помощью Zustand.',
        'Сотрудничает со старшими разработчиками, изучая и применяя лучшие практики индустрии.',
      ],
    },
    itransition: {
      role: 'Frontend-разработчик (стажёр)',
      location: 'Удалённо',
      period: '06/2026 – 07/2026',
      points: [
        'Создавал и оптимизировал современные веб-интерфейсы на React.js и TypeScript.',
        'Разрабатывал full-stack функциональность на React.js (frontend) и Express.js (backend).',
        'Превращал дизайн-системы из Figma в готовые к продакшену адаптивные компоненты.',
        'Писал чистый, поддерживаемый код, следуя лучшим практикам и стандартам код-ревью.',
      ],
    },
  },
  projects: {
    'task-manager-bot': {
      description:
        'Личный Telegram-бот Task Manager, работает 24/7 на Azure Ubuntu VM через PM2. Базовые CRUD-операции, многошаговые состояния диалога и статистика пользователей.',
      demoLabel: 'демо →',
      githubLabel: 'github →',
    },
    rulda: {
      description:
        'SPA для изучения ПДД со 100+ дорожными знаками и 600+ тестовыми вопросами. Аутентификация и realtime база на Firebase, развёрнуто на Netlify и проиндексировано в Google.',
      demoLabel: 'демо →',
      githubLabel: 'github →',
    },
    'portfolio-website': {
      description:
        'Более раннее личное портфолио на React и Tailwind CSS с рабочей формой обратной связи через EmailJS.',
      demoLabel: 'демо →',
      githubLabel: 'github →',
    },
  },
  skills: {
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Инструменты и ОС',
    },
  },
  education: {
    school21: {
      program: 'Программная инженерия',
      period: '11/2025 – по настоящее время',
    },
    tift: {
      program: 'Бакалавр, Компьютерные науки',
      period: '09/2024 – по настоящее время',
    },
  },
  footer: {
    title: ['давайте', 'что-то', 'создадим.'],
  },
}
