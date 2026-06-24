import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { cn } from '@/lib/cn'

/**
 * Tooltip — a short, non-interactive label revealed on hover/focus, modelled on the
 * Lightspeed Helios tooltip (https://helios.hashicorp.design/components/tooltip):
 * a compact inverted bubble (dark on light themes, light on dark) with a small arrow,
 * a brief open delay, and a max width so long text wraps. Built on Radix Tooltip, so
 * it's keyboard-accessible (focus opens it, Esc dismisses) and positions itself.
 *
 * Compose it shadcn-style — `Tooltip` bundles its own Provider, so no app-root setup
 * is needed:
 *
 *   <Tooltip>
 *     <TooltipTrigger asChild>
 *       <Button size="icon"><Info /></Button>
 *     </TooltipTrigger>
 *     <TooltipContent>Helpful hint</TooltipContent>
 *   </Tooltip>
 *
 * Use a shared `TooltipProvider` higher up only if you want a group of tooltips to
 * share the "skip delay when moving between them" behaviour.
 */
export const TooltipProvider = TooltipPrimitive.Provider
export const TooltipTrigger = TooltipPrimitive.Trigger

export function Tooltip({
  delayDuration = 150,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root delayDuration={delayDuration} {...props} />
    </TooltipPrimitive.Provider>
  )
}

export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          // Inverted Helios bubble: foreground surface + background text so it stays
          // legible (dark-on-light theme, light-on-dark theme) without bespoke tokens.
          'z-50 max-w-xs select-none text-balance rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium leading-snug text-background shadow-md',
          className,
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="fill-foreground" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}
