import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Locale, Dictionary } from '../../config/i18n'
import { en, ru } from '../../config/i18n'

const dictionaries: Record<Locale, Dictionary> = { en, ru }

interface I18nContextValue {
  locale: Locale
  t: Dictionary
  setLocale: (locale: Locale) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

function getInitialLocale(): Locale {
  const stored = localStorage.getItem('locale')
  return stored === 'ru' ? 'ru' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    localStorage.setItem('locale', locale)
    document.documentElement.setAttribute('lang', locale)
  }, [locale])

  return (
    <I18nContext.Provider value={{ locale, t: dictionaries[locale], setLocale: setLocaleState }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
