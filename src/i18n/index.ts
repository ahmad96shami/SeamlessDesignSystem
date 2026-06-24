import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { useUiStore } from '@/stores/uiStore'
import arCommon from './locales/ar/common.json'
import enCommon from './locales/en/common.json'

// Minimal i18n: only the strings the design-system primitives render
// (date-picker, searchable-select, data-table). Extend the locale files as you
// add components.
void i18n.use(initReactI18next).init({
  resources: {
    ar: { common: arCommon },
    en: { common: enCommon },
  },
  lng: useUiStore.getState().language,
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
})

export default i18n
