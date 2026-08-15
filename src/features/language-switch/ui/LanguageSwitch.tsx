import { useI18n } from '../../../shared/lib/i18n'
import type { Locale } from '../../../shared/config/i18n'

const LOCALES: Locale[] = ['en', 'ru']

export function LanguageSwitch() {
  const { locale, setLocale } = useI18n()

  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {LOCALES.map((l) => (
        <button
          key={l}
          className={`lang-btn${locale === l ? ' active' : ''}`}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
