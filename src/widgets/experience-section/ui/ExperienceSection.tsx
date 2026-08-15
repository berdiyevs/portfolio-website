import { experienceItems } from '../../../entities/experience'
import { useI18n } from '../../../shared/lib/i18n'
import './ExperienceSection.css'

export function ExperienceSection() {
  const { t } = useI18n()

  return (
    <section id="experience" className="section">
      <h2 className="section-title">
        <span className="section-index">01</span> {t.sections.experience}
      </h2>
      <div className="experience-list">
        {experienceItems.map((job) => {
          const info = t.experience[job.id]
          return (
            <div className="experience-item" key={job.id}>
              <div className="experience-meta">
                <p className="experience-period">{info.period}</p>
                <p className="experience-location">{info.location}</p>
              </div>
              <div>
                <h3 className="experience-role">
                  {info.role} <span className="experience-at">@ {job.company}</span>
                </h3>
                <ul className="experience-points">
                  {info.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
