import { ThemeToggle } from '../../../features/theme-toggle'
import { LanguageSwitch } from '../../../features/language-switch'
import { useI18n } from '../../../shared/lib/i18n'
import './Header.css'

export function Header() {
  const { t } = useI18n()

  return (
    <nav className="nav">
      <span className="nav-logo">SB</span>
      <div className="nav-links">
        <a href="#experience">{t.nav.experience}</a>
        <a href="#projects">{t.nav.projects}</a>
        <a href="#skills">{t.nav.skills}</a>
        <a href="#contact">{t.nav.contact}</a>
      </div>
      <div className="nav-controls">
        <LanguageSwitch />
        <ThemeToggle />
      </div>
    </nav>
  )
}
