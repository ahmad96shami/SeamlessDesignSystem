import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close

/**
 * Shared scroll state for a dialog body. `DialogContent` measures the scroll
 * container plus the (sticky) header/footer heights and publishes whether there's
 * hidden content above/below. The header and footer register themselves so the
 * content can park a scroll-shadow gradient exactly at their inner edge.
 */
interface DialogScroll {
  registerHeader: (el: HTMLElement | null) => void
  registerFooter: (el: HTMLElement | null) => void
}
const DialogScrollContext = React.createContext<DialogScroll>({
  registerHeader: () => {},
  registerFooter: () => {},
})

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        'fixed inset-0 z-50 bg-[var(--ls-color-overlay-neutral-strong)]',
        className,
      )}
      {...props}
    />
  )
}

export function DialogContent({
  className,
  children,
  onInteractOutside,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  // Callback refs stored as state: the effect re-runs once the node is actually
  // attached, avoiding the `ref.current === null in effect` race that left the
  // observers unwired.
  const [scrollEl, setScrollEl] = React.useState<HTMLDivElement | null>(null)
  const [contentEl, setContentEl] = React.useState<HTMLDivElement | null>(null)
  const [headerEl, setHeaderEl] = React.useState<HTMLElement | null>(null)
  const [footerEl, setFooterEl] = React.useState<HTMLElement | null>(null)
  const [canScrollUp, setCanScrollUp] = React.useState(false)
  const [canScrollDown, setCanScrollDown] = React.useState(false)
  // Sticky header/footer heights — so the shadows sit at their inner edges, not
  // over the bars themselves.
  const [headerH, setHeaderH] = React.useState(0)
  const [footerH, setFooterH] = React.useState(0)

  const measure = React.useCallback(() => {
    if (scrollEl) {
      const up = scrollEl.scrollTop > 1
      const down = scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight > 1
      setCanScrollUp((p) => (p === up ? p : up))
      setCanScrollDown((p) => (p === down ? p : down))
    }
    const hh = headerEl?.offsetHeight ?? 0
    const fh = footerEl?.offsetHeight ?? 0
    setHeaderH((p) => (p === hh ? p : hh))
    setFooterH((p) => (p === fh ? p : fh))
  }, [scrollEl, headerEl, footerEl])

  React.useEffect(() => {
    if (!scrollEl) return
    measure()
    // Re-measure after layout settles (content/fonts), in case the first pass ran
    // before the body had its final height.
    const raf = requestAnimationFrame(measure)
    scrollEl.addEventListener('scroll', measure, { passive: true })
    const ro = new ResizeObserver(() => measure())
    // Observe BOTH: `scrollEl` catches viewport-driven clip changes; `contentEl`
    // catches the body growing/shrinking (fonts swapping in, async loads, the edit-mode
    // spinner→form swap) — which often leaves the scroll box's own size unchanged when
    // the body fits, so observing only `scrollEl` would miss it and leave a stale shadow.
    ro.observe(scrollEl)
    if (contentEl) ro.observe(contentEl)
    // Web fonts swapping in reflows text height after first paint.
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) measure()
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      scrollEl.removeEventListener('scroll', measure)
      ro.disconnect()
    }
  }, [scrollEl, contentEl, measure])

  const scroll = React.useMemo<DialogScroll>(
    () => ({ registerHeader: setHeaderEl, registerFooter: setFooterEl }),
    [],
  )

  // A modal Radix popper (Select/Dropdown/Popover) open inside the dialog disables outside pointer
  // events, dropping the dialog content to pointer-events:none — so a click on empty dialog space
  // resolves to the body and Radix reads it as an outside interaction. The modal dialog *defers*
  // that detection to the `click` event (deferPointerDownOutside), by which point the popper has
  // already closed on pointerdown and unmounted. So we snapshot — at pointerdown, capture phase,
  // before the popper dismisses — whether a popper was open, and use that in the dismiss guard.
  const popperOpenAtPointerDownRef = React.useRef(false)
  React.useEffect(() => {
    const onPointerDown = () => {
      popperOpenAtPointerDownRef.current = !!document.querySelector(
        '[data-radix-popper-content-wrapper],[data-radix-select-viewport]',
      )
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [])

  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        // Physical left/translate keep it centered in both RTL and LTR; content inside flows by `dir`.
        // The Content itself does NOT scroll — the inner wrapper does — so the close button, the
        // sticky header/footer, and the scroll-shadow gradients all stay pinned while the body scrolls.
        className={cn(
          'fixed left-1/2 top-1/2 z-50 flex max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-xl',
          className,
        )}
        onInteractOutside={(event) => {
          onInteractOutside?.(event)
          if (event.defaultPrevented) return
          // Keep the dialog open if a popper was open when the interaction began (it owns that
          // click and closes itself). The ref covers the deferred-to-`click` case where the popper
          // has since unmounted; the live query covers any non-deferred path.
          if (
            popperOpenAtPointerDownRef.current ||
            document.querySelector(
              '[data-radix-popper-content-wrapper],[data-radix-select-viewport]',
            )
          ) {
            event.preventDefault()
          }
        }}
        {...props}
      >
        <DialogScrollContext.Provider value={scroll}>
          {/* Scrollable body. The inner wrapper carries the layout/padding (and is the
              ResizeObserver target for content-height changes); the sticky header/footer
              own the top/bottom padding so they pin flush without vertical margin hacks. */}
          <div ref={setScrollEl} className="min-h-0 overflow-y-auto">
            <div ref={setContentEl} className="grid gap-4 px-6">
              {children}
            </div>
          </div>
          {/* Scroll shadows: gradients parked just below the header / above the footer
              (or the very edge when there's none). They live on the non-scrolling
              Content, so the scroll container can't clip them. Visible only when there's
              hidden content in that direction. */}
          <div
            aria-hidden
            style={{ top: headerH }}
            className={cn(
              'dlg-scroll-shadow-top pointer-events-none absolute inset-x-0 z-[15] h-6 origin-top transition-[opacity,scale] duration-300 ease-out',
              canScrollUp ? 'scale-y-100 opacity-100' : 'scale-y-50 opacity-0',
            )}
          />
          <div
            aria-hidden
            style={{ bottom: footerH }}
            className={cn(
              'dlg-scroll-shadow-bottom pointer-events-none absolute inset-x-0 z-[15] h-6 origin-bottom transition-[opacity,scale] duration-300 ease-out',
              canScrollDown ? 'scale-y-100 opacity-100' : 'scale-y-50 opacity-0',
            )}
          />
        </DialogScrollContext.Provider>
        {/* Close button lives on the non-scrolling Content, so it never scrolls away. */}
        <DialogPrimitive.Close className="absolute end-4 top-4 z-20 flex size-9 items-center justify-center rounded-md text-muted-foreground opacity-80 transition-colors hover:bg-accent hover:text-foreground hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring">
          <X className="size-5" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  const { registerHeader } = React.useContext(DialogScrollContext)
  return (
    <div
      ref={registerHeader}
      // Pinned to the top of the scrollable body so the title (and the close button
      // beside it) stay visible while the body scrolls. `-mx-6` (+ ps-6) makes the bar
      // full-bleed and masks content sliding under it; the body has no top padding, so
      // pt-6 alone places the title. pe-12 clears the close button.
      className={cn(
        'sticky top-0 z-10 -mx-6 flex flex-col gap-1.5 bg-popover pb-1 pe-12 ps-6 pt-6',
        className,
      )}
      {...props}
    />
  )
}

export function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  const { registerFooter } = React.useContext(DialogScrollContext)
  return (
    <div
      ref={registerFooter}
      // Mirror of the header, pinned to the bottom of the scrollable body so the
      // actions stay reachable without scrolling. Full-bleed via `-mx-6`; the body has
      // no bottom padding, so pb-6 alone places the actions.
      className={cn(
        'sticky bottom-0 z-10 -mx-6 flex flex-col-reverse gap-2 bg-popover px-6 pb-6 pt-1 sm:flex-row sm:justify-end',
        className,
      )}
      {...props}
    />
  )
}

export function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn('text-lg font-semibold leading-none tracking-tight', className)}
      {...props}
    />
  )
}

export function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}
