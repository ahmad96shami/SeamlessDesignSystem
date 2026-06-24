import { Toaster as SonnerToaster } from 'sonner'
import { CircleCheck, Info, OctagonAlert, TriangleAlert } from 'lucide-react'
import { useUiStore } from '@/stores/uiStore'

/**
 * App-wide toast host, restyled to match the Helios Toast: a soft status-tinted
 * card with a status-colored icon + title, a neutral description, and a plain
 * dismiss (X) pinned to the inline-end. All of the coloring lives in index.css,
 * keyed off Sonner's `data-type`, so `richColors` is intentionally OFF — its
 * built-in palette would fight our Helios tokens. The default per-type glyphs
 * are swapped for the matching Lucide icons. Theme + direction follow the app.
 */
const icons = {
  success: <CircleCheck className="size-5" aria-hidden />,
  error: <OctagonAlert className="size-5" aria-hidden />,
  warning: <TriangleAlert className="size-5" aria-hidden />,
  info: <Info className="size-5" aria-hidden />,
}

export function Toaster() {
  const theme = useUiStore((s) => s.theme)
  return (
    <SonnerToaster
      theme={theme}
      position="top-center"
      // Clear the 56px app header so toasts don't overlap it (default top offset is 24px).
      offset={{ top: 72 }}
      closeButton
      icons={icons}
    />
  )
}

export { toast } from 'sonner'
