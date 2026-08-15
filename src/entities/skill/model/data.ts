export interface SkillGroup {
  id: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { id: 'frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS'] },
  { id: 'backend', items: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB'] },
  { id: 'tools', items: ['Git', 'Linux', 'Postman', 'Docker'] },
]
