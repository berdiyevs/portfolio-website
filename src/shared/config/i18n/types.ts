export type Locale = 'en' | 'ru'

export interface Dictionary {
  nav: {
    experience: string
    projects: string
    skills: string
    contact: string
  }
  hero: {
    eyebrow: string
    headline: string[]
    subtitle: string
    viewProjects: string
    getInTouch: string
  }
  terminal: {
    whoamiOutput: string
    statusOutput: string
  }
  sections: {
    experience: string
    projects: string
    skills: string
    education: string
  }
  experience: Record<
    string,
    { role: string; location: string; period: string; points: string[] }
  >
  projects: Record<string, { description: string; demoLabel: string; githubLabel: string }>
  skills: { groups: Record<string, string> }
  education: Record<string, { program: string; period: string }>
  footer: { title: string[] }
}
