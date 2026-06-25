import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { format, parse, isValid } from 'date-fns'
import { ar, enUS } from 'date-fns/locale'
import { Calendar as CalendarIcon } from 'lucide-react'
import type { DateRange } from 'react-day-picker'
import { cn } from '@/lib/cn'
import { useUiStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

const WIRE = 'yyyy-MM-dd'

/** Parse a `yyyy-MM-dd` wire string to a Date (undefined when empty/invalid). */
function toDate(value?: string): Date | undefined {
  if (!value) return undefined
  const d = parse(value, WIRE, new Date())
  return isValid(d) ? d : undefined
}
const toWire = (d: Date) => format(d, WIRE)

/** Field-like trigger shared by both pickers; mirrors the Input look + Go focus ring. */
const triggerClass = (placeholder: boolean, invalid?: boolean) =>
  cn(
    'flex h-10 w-full items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm transition-colors',
    // Keyboard focus shows the ring via focus-visible; clicking to open a popover does NOT
    // trigger focus-visible, so mirror the same Go border + ring while the panel is open.
    'focus-visible:outline-none focus-visible:border-[var(--ls-color-border-go-default)] focus-visible:[box-shadow:var(--ls-focus-ring)]',
    'data-[state=open]:border-[var(--ls-color-border-go-default)] data-[state=open]:[box-shadow:var(--ls-focus-ring)]',
    'disabled:cursor-not-allowed disabled:opacity-50',
    invalid && 'border-[var(--ls-color-border-no-default)]',
    placeholder && 'text-muted-foreground',
  )

interface DatePickerProps {
  value?: string
  onChange?: (value: string) => void
  id?: string
  placeholder?: string
  disabled?: boolean
  'aria-invalid'?: boolean
  'aria-label'?: string
}

export function DatePicker({
  value,
  onChange,
  id,
  placeholder,
  disabled,
  'aria-invalid': invalid,
  'aria-label': ariaLabel,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const language = useUiStore((s) => s.language)
  const locale = language === 'ar' ? ar : enUS
  const selected = toDate(value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        type="button"
        disabled={disabled}
        aria-invalid={invalid}
        aria-label={ariaLabel}
        className={triggerClass(!selected, invalid)}
      >
        <span dir="ltr">
          {selected ? format(selected, 'd MMM yyyy', { locale }) : (placeholder ?? '—')}
        </span>
        <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent>
        <Calendar
          mode="single"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          locale={locale}
          selected={selected}
          defaultMonth={selected}
          onSelect={(d) => {
            onChange?.(d ? toWire(d) : '')
            setOpen(false)
          }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}

interface DateRangePickerProps {
  from?: string
  to?: string
  onChange?: (range: { from: string; to: string }) => void
  id?: string
  placeholder?: string
  disabled?: boolean
}

export function DateRangePicker({
  from,
  to,
  onChange,
  id,
  placeholder,
  disabled,
}: DateRangePickerProps) {
  const { t } = useTranslation()
  const [open, setOpen] = React.useState(false)
  const language = useUiStore((s) => s.language)
  const locale = language === 'ar' ? ar : enUS

  const committed: DateRange | undefined = toDate(from)
    ? { from: toDate(from), to: toDate(to) }
    : undefined
  // Draft selection lives only inside the open popover; it's committed on Apply, discarded otherwise.
  const [draft, setDraft] = React.useState<DateRange | undefined>(committed)
  const fmt = (d: Date) => format(d, 'd MMM yyyy', { locale })

  const label = committed?.from
    ? committed.to
      ? `${fmt(committed.from)} – ${fmt(committed.to)}`
      : fmt(committed.from)
    : (placeholder ?? '—')

  const onOpenChange = (next: boolean) => {
    if (next) setDraft(committed) // seed the draft from the committed value each time it opens
    setOpen(next)
  }
  const apply = () => {
    if (!draft?.from) return
    onChange?.({ from: toWire(draft.from), to: toWire(draft.to ?? draft.from) })
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        id={id}
        type="button"
        disabled={disabled}
        className={triggerClass(!committed?.from)}
      >
        <span dir="ltr" className="truncate">
          {label}
        </span>
        <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent>
        <Calendar
          mode="range"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          locale={locale}
          selected={draft}
          defaultMonth={draft?.from ?? committed?.from}
          onSelect={setDraft}
          numberOfMonths={2}
          autoFocus
        />
        <div className="flex items-center justify-between gap-2 border-t p-3">
          <Button variant="ghost" size="sm" onClick={() => setDraft(undefined)}>
            {t('common.reset')}
          </Button>
          <Button size="sm" onClick={apply} disabled={!draft?.from}>
            {t('common.apply')}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
