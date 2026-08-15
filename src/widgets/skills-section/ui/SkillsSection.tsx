import { skillGroups } from '../../../entities/skill'
import { useI18n } from '../../../shared/lib/i18n'
import './SkillsSection.css'

export function SkillsSection() {
  const { t } = useI18n()

  return (
    <section id="skills" className="section">
      <h2 className="section-title">
        <span className="section-index">03</span> {t.sections.skills}
      </h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skills-group" key={group.id}>
            <p className="skills-label">{t.skills.groups[group.id]}</p>
            <div className="skills-chips">
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
