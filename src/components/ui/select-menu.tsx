import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Custom drop list — a fully styled, accessible single-select built on Radix Select
 * (listbox semantics, keyboard nav + typeahead, RTL via the app's DirectionProvider).
 *
 * Unlike the native `Select`, the option panel itself is themable, so it carries the
 * Helios surface: rounded popover, Go-indigo active row, check on the selected item.
 * Compose it shadcn-style:
 *
 *   <SelectMenu value={v} onValueChange={setV}>
 *     <SelectMenuTrigger><SelectMenuValue placeholder="Choose…" /></SelectMenuTrigger>
 *     <SelectMenuContent>
 *       <SelectMenuItem value="retail">Retail</SelectMenuItem>
 *     </SelectMenuContent>
 *   </SelectMenu>
 */
export const SelectMenu = SelectPrimitive.Root
export const SelectMenuGroup = SelectPrimitive.Group
export const SelectMenuValue = SelectPrimitive.Value

/** Field-style trigger; mirrors the Input/native-Select look + Go focus ring + double caret. */
export const SelectMenuTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentProps<typeof SelectPrimitive.Trigger>
>(function SelectMenuTrigger({ className, children, ...props }, ref) {
  return (
    <SelectPrimitive.Trigger
      ref={ref}
      className={cn(
        // ps-3 = gap before the value; pe-2 = gap after the double-chevron (the trailing edge,
        // i.e. the left side in RTL). Lower pe-* to nudge the chevron closer to that edge.
        'flex h-10 w-full items-center justify-between gap-2 rounded-md border border-input bg-card pe-2 ps-3 text-sm transition-colors',
        '[&>span]:line-clamp-1 [&>span]:text-start data-[placeholder]:text-muted-foreground',
        // Keyboard focus shows the ring via focus-visible; a mouse click that opens the list
        // does NOT trigger focus-visible, so mirror the Go border + ring while it's open.
        'focus-visible:outline-none focus-visible:border-[var(--ls-color-border-go-default)] focus-visible:[box-shadow:var(--ls-focus-ring)]',
        'data-[state=open]:border-[var(--ls-color-border-go-default)] data-[state=open]:[box-shadow:var(--ls-focus-ring)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'aria-[invalid=true]:border-[var(--ls-color-border-no-default)]',
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
})

function ScrollButton({
  dir,
  ...props
}: { dir: 'up' | 'down' } & React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  const Cmp = dir === 'up' ? SelectPrimitive.ScrollUpButton : SelectPrimitive.ScrollDownButton
  const Icon = dir === 'up' ? ChevronUp : ChevronDown
  return (
    <Cmp className="flex cursor-default items-center justify-center py-1 text-muted-foreground" {...props}>
      <Icon className="size-4" />
    </Cmp>
  )
}

export function SelectMenuContent({
  className,
  children,
  position = 'popper',
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        sideOffset={sideOffset}
        className={cn(
          'relative z-50 max-h-[var(--radix-select-content-available-height)] min-w-[8rem] overflow-hidden rounded-lg border bg-popover p-1.5 text-popover-foreground shadow-lg',
          position === 'popper' && 'w-full min-w-[var(--radix-select-trigger-width)]',
          className,
        )}
        {...props}
      >
        <ScrollButton dir="up" />
        <SelectPrimitive.Viewport className="p-0">{children}</SelectPrimitive.Viewport>
        <ScrollButton dir="down" />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

export function SelectMenuLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      className={cn('px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground', className)}
      {...props}
    />
  )
}

export function SelectMenuItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex w-full cursor-pointer select-none items-center rounded-md px-2.5 py-2 text-sm outline-none',
        // Selected row reads as a Go-tinted highlight (no checkmark). Hover/keyboard focus
        // overrides it with the neutral accent so the active row is still distinguishable.
        'data-[state=checked]:bg-go-subtle data-[state=checked]:font-medium data-[state=checked]:text-go',
        'focus:bg-accent focus:text-accent-foreground',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

export function SelectMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator className={cn('-mx-1.5 my-1.5 h-px bg-border', className)} {...props} />
  )
}

/* ------------------------------------------------------------------------------------------------
 * `Select` — backward-compatible drop-in for the native `<select>`
 * ----------------------------------------------------------------------------------------------*/

/** Radix forbids an empty-string item value; map `""` to this sentinel transparently. */
const EMPTY_VALUE = '__empty__'

interface SelectOption {
  value: string
  label: React.ReactNode
  disabled?: boolean
}

/** Flatten `<option>` children (incl. arrays from `.map()` and Fragments) into option data. */
function optionsFromChildren(children: React.ReactNode): SelectOption[] {
  const out: SelectOption[] = []
  const walk = (nodes: React.ReactNode) => {
    React.Children.forEach(nodes, (child) => {
      if (!React.isValidElement(child)) return
      if (child.type === React.Fragment) {
        walk((child.props as { children?: React.ReactNode }).children)
        return
      }
      const p = child.props as { value?: string | number; children?: React.ReactNode; disabled?: boolean }
      const raw = p.value == null ? '' : String(p.value)
      out.push({ value: raw === '' ? EMPTY_VALUE : raw, label: p.children, disabled: p.disabled })
    })
  }
  walk(children)
  return out
}

export interface SelectProps
  extends Omit<
    React.ComponentProps<typeof SelectPrimitive.Trigger>,
    'value' | 'defaultValue' | 'onChange' | 'children' | 'dir'
  > {
  value?: string
  defaultValue?: string
  /** Native-style handler — receives an event-like `{ target: { value } }` (RHF-compatible). */
  onChange?: (event: { target: { value: string; name?: string } }) => void
  /** Radix-style handler — receives the value directly. */
  onValueChange?: (value: string) => void
  name?: string
  required?: boolean
  placeholder?: string
  children?: React.ReactNode
}

/**
 * Drop-in replacement for a native `<select>`: same `value`/`onChange`(event) +
 * `<option>` children API, but renders the Helios {@link SelectMenu}. Existing screens
 * adopt the styled drop list with a one-line import swap. `""` option/values are mapped
 * to an internal sentinel (Radix bans empty item values); callers still see/emit `""`.
 * For react-hook-form, use a `Controller` (this is not a native element, so `register`'s
 * ref/value wiring does not apply).
 */
export const Select = React.forwardRef<React.ElementRef<typeof SelectPrimitive.Trigger>, SelectProps>(
  function Select(
    {
      value,
      defaultValue,
      onChange,
      onValueChange,
      name,
      disabled,
      required,
      placeholder,
      className,
      children,
      ...triggerProps
    },
    ref,
  ) {
    const options = React.useMemo(() => optionsFromChildren(children), [children])
    const toRadix = (v: string | undefined) =>
      v == null ? undefined : String(v) === '' ? EMPTY_VALUE : String(v)
    const emit = (v: string) => {
      const out = v === EMPTY_VALUE ? '' : v
      onValueChange?.(out)
      onChange?.({ target: { value: out, name } })
    }
    return (
      <SelectMenu
        value={value !== undefined ? toRadix(value) : undefined}
        defaultValue={defaultValue !== undefined ? toRadix(defaultValue) : undefined}
        onValueChange={emit}
        disabled={disabled}
        name={name}
        required={required}
      >
        <SelectMenuTrigger ref={ref} className={className} {...triggerProps}>
          <SelectMenuValue placeholder={placeholder} />
        </SelectMenuTrigger>
        <SelectMenuContent>
          {options.map((o, i) => (
            <SelectMenuItem key={`${o.value}-${i}`} value={o.value} disabled={o.disabled}>
              {o.label}
            </SelectMenuItem>
          ))}
        </SelectMenuContent>
      </SelectMenu>
    )
  },
)
