import { DayPicker, type DropdownProps } from 'react-day-picker'
import { ChevronLeft, ChevronRight, ChevronsUpDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { buttonVariants } from '@/components/ui/button'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

/**
 * Default navigable range for the month/year dropdowns: roughly two decades back
 * (history) through a few years forward (post-dated cheques, route plans). Callers
 * can override via `startMonth`/`endMonth`.
 */
function defaultRange() {
  const year = new Date().getFullYear()
  return { start: new Date(year - 20, 0), end: new Date(year + 5, 11) }
}

/** Month/year `<select>` styled to match the Input look; replaces rdp's default (whose
 * stylesheet we don't ship). Honours `dir` via logical padding/positioning. */
function CalendarDropdown({ options, className, ...selectProps }: DropdownProps) {
  return (
    <span className="relative inline-flex items-center">
      <select
        {...selectProps}
        className={cn(
          'h-8 cursor-pointer appearance-none rounded-md border border-input bg-card pe-7 ps-2 text-sm font-medium text-foreground transition-colors',
          'hover:bg-accent',
          'focus-visible:outline-none focus-visible:border-[var(--ls-color-border-go-default)] focus-visible:ring-2 focus-visible:ring-ring/30',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
      >
        {options?.map(({ value, label, disabled }) => (
          <option key={value} value={value} disabled={disabled}>
            {label}
          </option>
        ))}
      </select>
      <ChevronsUpDown className="pointer-events-none absolute end-2 size-4 text-muted-foreground" />
    </span>
  )
}

/** react-day-picker v10 styled to the Helios design language; honours `dir` for RTL. */
export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'dropdown',
  startMonth,
  endMonth,
  dir,
  ...props
}: CalendarProps) {
  const rtl = dir === 'rtl'
  const range = defaultRange()
  return (
    <DayPicker
      dir={dir}
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      startMonth={startMonth ?? range.start}
      endMonth={endMonth ?? range.end}
      className={cn('p-3', className)}
      classNames={{
        months: 'relative flex flex-col gap-4 sm:flex-row',
        month: 'flex w-full flex-col gap-4',
        month_caption: 'flex h-9 items-center justify-center px-9',
        caption_label: 'text-sm font-semibold',
        dropdowns: 'flex items-center gap-1.5',
        nav: 'absolute inset-x-0 top-0 flex items-center justify-between',
        button_previous: cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'size-8'),
        button_next: cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'size-8'),
        month_grid: 'w-full border-collapse',
        weekdays: 'flex',
        weekday: 'w-9 text-[0.7rem] font-medium uppercase text-muted-foreground',
        week: 'mt-1 flex w-full',
        day: 'relative size-9 p-0 text-center text-sm focus-within:relative focus-within:z-10',
        day_button: cn(
          buttonVariants({ variant: 'ghost', size: 'icon' }),
          'size-9 rounded-md font-normal',
        ),
        // Selection states target the day_button inside the cell.
        selected:
          '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button:hover]:bg-[var(--ls-color-bg-go-strong)] [&>button:hover]:text-primary-foreground',
        today: '[&>button]:border [&>button]:border-[var(--ls-color-border-go-default)]',
        outside: 'text-muted-foreground/50',
        disabled: 'text-muted-foreground/40 opacity-50',
        range_middle:
          'rounded-none bg-accent [&>button]:rounded-none [&>button]:bg-transparent [&>button]:text-accent-foreground [&>button:hover]:bg-transparent',
        range_start: 'rounded-s-md bg-accent',
        range_end: 'rounded-e-md bg-accent',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Dropdown: CalendarDropdown,
        // The default Nav passes a semantic orientation (prev=left, next=right) that is NOT
        // dir-aware, while CSS flips the buttons' physical positions in RTL. Flip the icon for
        // RTL so each arrow points toward its button's actual side.
        Chevron: ({ orientation, className: cl }) => {
          const pointsRight = rtl ? orientation === 'left' : orientation === 'right'
          const Icon = pointsRight ? ChevronRight : ChevronLeft
          return <Icon className={cn('size-4', cl)} />
        },
      }}
      {...props}
    />
  )
}
