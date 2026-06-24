import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring',
  {
    variants: {
      // Helios status badges: subtle tint background + readable fg + soft border
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'border-border text-foreground',
        go: 'border-[var(--ls-color-border-go-soft)] bg-[var(--ls-color-bg-go-highlight-default)] text-[var(--ls-color-fg-go-default)]',
        success:
          'border-[var(--ls-color-border-success-soft)] bg-[var(--ls-color-bg-success-highlight-default)] text-[var(--ls-color-fg-success-default)]',
        warning:
          'border-[var(--ls-color-border-warning-soft)] bg-[var(--ls-color-bg-warning-highlight-default)] text-[var(--ls-color-fg-warning-default)]',
        danger:
          'border-[var(--ls-color-border-no-soft)] bg-[var(--ls-color-bg-no-highlight-default)] text-[var(--ls-color-fg-no-default)]',
        info: 'border-[var(--ls-color-border-supplementary-soft)] bg-[var(--ls-color-bg-supplementary-highlight-default)] text-[var(--ls-color-fg-supplementary-default)]',
        ai: 'border-[var(--ls-color-border-ai-soft)] bg-[var(--ls-color-bg-ai-highlight-default)] text-[var(--ls-color-fg-ai-default)]',
        muted: 'border-transparent bg-muted text-muted-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface BadgeProps
  extends React.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { badgeVariants }
