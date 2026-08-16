export interface SkillGroup {
  id: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { id: 'frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'TanStack Query', 'MantineUI'] },
  { id: 'backend', items: ['Node.js', 'Express.js', 'PostgreSQL', 'SQLite'] },
  { id: 'tools', items: ['Vitest', 'Azure', 'Git', 'Linux', 'Postman', 'Docker'] },
]
