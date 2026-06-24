import { useEffect } from 'react'
import { DirectionProvider } from '@radix-ui/react-direction'
import { useTranslation } from 'react-i18next'
import { dirFor, useUiStore } from '@/stores/uiStore'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ShowcaseHeader } from '@/components/layout/ShowcaseHeader'
import { DesignSystemPage } from '@/pages/DesignSystemPage'

export function App() {
  const language = useUiStore((s) => s.language)
  const { i18n } = useTranslation()

  // Keep i18n in sync with the UI store language.
  useEffect(() => {
    if (i18n.language !== language) void i18n.changeLanguage(language)
  }, [language, i18n])

  return (
    <DirectionProvider dir={dirFor(language)}>
      <TooltipProvider delayDuration={150} skipDelayDuration={300}>
        <div className="min-h-screen bg-background text-foreground">
          <ShowcaseHeader />
          <main className="px-4 py-8 sm:px-6 lg:px-8">
            <DesignSystemPage />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </DirectionProvider>
  )
}
