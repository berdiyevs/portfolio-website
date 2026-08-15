import { projectItems } from '../../../entities/project'
import { useI18n } from '../../../shared/lib/i18n'
import './ProjectsSection.css'

export function ProjectsSection() {
  const { t } = useI18n()

  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        <span className="section-index">02</span> {t.sections.projects}
      </h2>
      <div className="project-grid">
        {projectItems.map((project) => {
          const info = t.projects[project.id]
          return (
            <article className="project-card" key={project.id}>
              <p className="project-stack">{project.stack}</p>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{info.description}</p>
              <div className="project-links">
                <a href={project.demo}>{info.demoLabel}</a>
                <a href={project.github}>{info.githubLabel}</a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
