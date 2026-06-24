import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@/lib/cn'

export function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      // `block` is required: Radix Label renders a `<label>` (display: inline by
      // default), and vertical margin/padding on an inline box don't push the control
      // below it — so the field wrapper's `space-y` gap (and the `pb-1` here) were both
      // being ignored, leaving the label stuck to the input. As a block they take
      // effect; `pb-1` keeps a baseline gap even without a spacing wrapper.
      className={cn('block text-sm font-medium leading-none select-none pb-1', className)}
      {...props}
    />
  )
}
