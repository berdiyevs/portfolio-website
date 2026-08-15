import { Terminal } from './Terminal'
import { useI18n } from '../../../shared/lib/i18n'
import './Hero.css'

export function Hero() {
  const { t } = useI18n()

  return (
    <header className="hero">
      <div className="hero-text">
        <p className="eyebrow">{t.hero.eyebrow}</p>
        <h1>
          {t.hero.headline.map((line, i) => (
            <span key={line}>
              {line}
              {i < t.hero.headline.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="hero-sub">{t.hero.subtitle}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            {t.hero.viewProjects}
          </a>
          <a className="btn" href="#contact">
            {t.hero.getInTouch}
          </a>
        </div>
      </div>
      <Terminal />
    </header>
  )
}
