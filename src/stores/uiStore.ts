import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Locale = 'ar' | 'en'
type Theme = 'light' | 'dark'

interface UiState {
  language: Locale
  theme: Theme
  setLanguage: (language: Locale) => void
  setTheme: (theme: Theme) => void
}

function applyLanguage(language: Locale) {
  document.documentElement.lang = language
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
}

/**
 * UI preferences for the showcase: page light/dark theme and RTL/LTR language.
 * The two design-system primitives that need it (date-picker, sonner) read from
 * this same store, so they drop into any app that provides an equivalent.
 */
export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      language: 'ar',
      theme: 'light',
      setLanguage: (language) => {
        applyLanguage(language)
        set({ language })
      },
      setTheme: (theme) => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        set({ theme })
      },
    }),
    { name: 'sds-ui' },
  ),
)

export const dirFor = (language: Locale): 'rtl' | 'ltr' => (language === 'ar' ? 'rtl' : 'ltr')
