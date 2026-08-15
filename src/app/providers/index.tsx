import type { ReactNode } from 'react'
import { ThemeProvider } from '../../shared/lib/theme'
import { I18nProvider } from '../../shared/lib/i18n'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <I18nProvider>{children}</I18nProvider>
    </ThemeProvider>
  )
}
