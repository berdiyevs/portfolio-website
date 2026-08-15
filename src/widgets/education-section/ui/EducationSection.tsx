import { educationItems } from '../../../entities/education'
import { useI18n } from '../../../shared/lib/i18n'
import './EducationSection.css'

export function EducationSection() {
  const { t } = useI18n()

  return (
    <section id="education" className="section">
      <h2 className="section-title">
        <span className="section-index">04</span> {t.sections.education}
      </h2>
      <div className="education-list">
        {educationItems.map((edu) => {
          const info = t.education[edu.id]
          return (
            <div className="education-item" key={edu.id}>
              <p className="education-period">{info.period}</p>
              <div>
                <p className="education-school">{edu.school}</p>
                <p className="education-program">{info.program}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
