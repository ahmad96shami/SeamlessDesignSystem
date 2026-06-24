import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import { useUiStore } from '@/stores/uiStore'
import { App } from '@/app/App'

// Apply persisted direction/language + theme to <html> before first paint.
const { language, theme } = useUiStore.getState()
document.documentElement.lang = language
document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
document.documentElement.classList.toggle('dark', theme === 'dark')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
