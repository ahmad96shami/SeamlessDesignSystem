import type { ComponentProps } from 'react'
import { Languages, Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useUiStore } from '@/stores/uiStore'
import logoWhite from '@/assets/brand/seamless-logo-white.png'

/** Always-dark icon button matching the Helios App Header utility actions. */
function ChromeButton({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'flex h-9 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium text-chrome-foreground transition-colors hover:bg-chrome-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome-accent/60',
        className,
      )}
      {...props}
    />
  )
}

/**
 * Minimal dark App Header for the showcase: brand on the inline-start, and the
 * two preview controls on the inline-end — RTL/LTR (Arabic/English) and the
 * page light/dark theme toggle the design-system page refers to.
 */
export function ShowcaseHeader() {
  const theme = useUiStore((s) => s.theme)
  const setTheme = useUiStore((s) => s.setTheme)
  const language = useUiStore((s) => s.language)
  const setLanguage = useUiStore((s) => s.setLanguage)

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-chrome-border bg-chrome px-2.5 text-chrome-foreground">
      <div className="flex min-w-0 items-center gap-2.5 px-1.5">
        <img src={logoWhite} alt="Seamless" className="size-7 shrink-0 object-contain" />
        <span className="text-base font-semibold">Seamless Design System</span>
      </div>

      <div className="flex items-center gap-1">
        <ChromeButton
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          title="Toggle direction (RTL / LTR)"
        >
          <Languages className="size-4" />
          <span>{language === 'ar' ? 'EN' : 'ع'}</span>
        </ChromeButton>
        <ChromeButton
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title="Toggle theme (light / dark)"
          aria-label="Toggle theme"
          className="w-9 px-0"
        >
          {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </ChromeButton>
      </div>
    </header>
  )
}
