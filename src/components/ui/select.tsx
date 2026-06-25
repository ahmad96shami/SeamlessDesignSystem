import * as React from 'react'
import { cn } from '@/lib/cn'

/**
 * Lightweight native `<select>` styled to match the design system. Native elements
 * honour `dir` automatically, keeping RTL correct without extra wiring. Pass
 * `<option>` children as usual.
 */
export function Select({ className, ...props }: React.ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'ls-select flex h-10 w-full appearance-none rounded-md border border-input bg-card ps-3 pe-9 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:border-[var(--ls-color-border-go-default)] focus-visible:[box-shadow:var(--ls-focus-ring)] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
