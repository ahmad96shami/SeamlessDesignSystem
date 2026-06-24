import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: ReactNode
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  /** Controlled active value. When it matches no option, none is highlighted. */
  value?: T
  defaultValue?: T
  onChange?: (value: T) => void
  className?: string
  'aria-label'?: string
}

/**
 * Segmented control — joined options with one active, ported from the
 * "Seamless POS Design System (Remix)" (components/forms/SegmentedControl.jsx).
 * Joined bordered container, 2px dividers between options, active option filled
 * with the Go primary. Mapped onto our shadcn/Helios tokens. Used e.g. for the
 * dashboard period presets (Today / 7 days / 30 days).
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  defaultValue,
  onChange,
  className,
  'aria-label': ariaLabel,
}: SegmentedControlProps<T>) {
  const [internal, setInternal] = useState<T | undefined>(defaultValue ?? options[0]?.value)
  const active = value !== undefined ? value : internal
  const select = (v: T) => {
    if (value === undefined) setInternal(v)
    onChange?.(v)
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-none overflow-hidden rounded-md border-2 border-border bg-card',
        className,
      )}
    >
      {options.map((opt) => {
        const isActive = opt.value === active
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => select(opt.value)}
            className={cn(
              'relative inline-flex h-10 cursor-pointer items-center whitespace-nowrap px-5 text-[15px] font-semibold transition-colors',
              'border-s-2 border-border first:border-s-0',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:z-10',
              isActive
                ? 'bg-primary text-primary-foreground'
                // Hover fill sits a step lighter than the border in both themes
                // (light: secondary #F1F2F7 > border #E3E4E9; dark: accent #3D3D41
                // > border #333337) so it reads as a soft highlight, not the edge.
                : 'text-foreground hover:bg-secondary dark:hover:bg-accent',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
