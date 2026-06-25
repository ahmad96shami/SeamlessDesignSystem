import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { Check, ChevronsUpDown, Search } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

/**
 * Searchable single-select — a drop-in for {@link Select} (same `value`/`onChange`
 * (event) + `<option>` children API) that adds a filter box for long lists
 * (customers, items, …). Built on the same Radix Popover the date-picker uses, so
 * it inherits RTL + the Helios surface. Pick via mouse or keyboard (↑/↓ to move,
 * Enter to choose, Esc to close); typing filters by option label (case-insensitive,
 * substring).
 *
 * A leading empty-value `<option value="">…</option>` is treated as the placeholder
 * (its text seeds `placeholder` and it is dropped from the list), so existing screens
 * swap `Select` → `SearchableSelect` with no other change.
 */

interface ComboOption {
  value: string
  label: React.ReactNode
  text: string
  disabled?: boolean
}

/** Best-effort plain text of an option label, used for filtering + the trigger display. */
function nodeText(node: React.ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (React.isValidElement(node))
    return nodeText((node.props as { children?: React.ReactNode }).children)
  return ''
}

/** Flatten `<option>` children (incl. arrays from `.map()` and Fragments) into option data. */
function optionsFromChildren(children: React.ReactNode): ComboOption[] {
  const out: ComboOption[] = []
  const walk = (nodes: React.ReactNode) => {
    React.Children.forEach(nodes, (child) => {
      if (!React.isValidElement(child)) return
      if (child.type === React.Fragment) {
        walk((child.props as { children?: React.ReactNode }).children)
        return
      }
      const p = child.props as {
        value?: string | number
        children?: React.ReactNode
        disabled?: boolean
      }
      const value = p.value == null ? '' : String(p.value)
      out.push({ value, label: p.children, text: nodeText(p.children), disabled: p.disabled })
    })
  }
  walk(children)
  return out
}

export interface SearchableSelectProps {
  value?: string
  defaultValue?: string
  /** Native-style handler — receives an event-like `{ target: { value } }` (RHF-compatible). */
  onChange?: (event: { target: { value: string; name?: string } }) => void
  /** Radix-style handler — receives the value directly. */
  onValueChange?: (value: string) => void
  /** Forwarded to the trigger (RHF `Controller` passes `field.onBlur`). */
  onBlur?: () => void
  name?: string
  id?: string
  disabled?: boolean
  required?: boolean
  /** Trigger placeholder; falls back to a leading empty-value option's label. */
  placeholder?: string
  /** Filter-box placeholder. */
  searchPlaceholder?: string
  className?: string
  children?: React.ReactNode
  'aria-label'?: string
  'aria-invalid'?: boolean
}

export const SearchableSelect = React.forwardRef<HTMLButtonElement, SearchableSelectProps>(
  function SearchableSelect(
    {
      value,
      defaultValue,
      onChange,
      onValueChange,
      onBlur,
      name,
      id,
      disabled,
      required,
      placeholder,
      searchPlaceholder,
      className,
      children,
      'aria-label': ariaLabel,
      'aria-invalid': ariaInvalid,
    },
    ref,
  ) {
    const { t } = useTranslation()
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState('')
    const [activeIndex, setActiveIndex] = React.useState(0)
    const [internal, setInternal] = React.useState(defaultValue ?? '')
    const listRef = React.useRef<HTMLUListElement>(null)

    const { emptyOption, options } = React.useMemo(() => {
      const all = optionsFromChildren(children)
      const emptyIdx = all.findIndex((o) => o.value === '')
      const empty = emptyIdx >= 0 ? all[emptyIdx] : undefined
      return { emptyOption: empty, options: all.filter((o) => o.value !== '') }
    }, [children])

    const selected = value !== undefined ? value : internal
    const selectedOption = options.find((o) => o.value === selected)
    const triggerText =
      selectedOption?.label ?? placeholder ?? emptyOption?.text ?? t('common.select')

    const filtered = React.useMemo(() => {
      const q = query.trim().toLowerCase()
      if (!q) return options
      return options.filter((o) => o.text.toLowerCase().includes(q))
    }, [options, query])

    const commit = (next: string) => {
      if (value === undefined) setInternal(next)
      onValueChange?.(next)
      onChange?.({ target: { value: next, name } })
      setOpen(false)
    }

    // Reset filter + highlight the selected (or first) row each time the panel opens.
    const onOpenChange = (next: boolean) => {
      if (next) {
        setQuery('')
        const idx = options.findIndex((o) => o.value === selected)
        setActiveIndex(idx >= 0 ? idx : 0)
      }
      setOpen(next)
    }

    // Keep the highlighted row in view while arrowing through a long list.
    React.useEffect(() => {
      if (!open) return
      const node = listRef.current?.children[activeIndex] as HTMLElement | undefined
      node?.scrollIntoView({ block: 'nearest' })
    }, [activeIndex, open])

    const move = (delta: number) => {
      if (!filtered.length) return
      setActiveIndex((i) => {
        let next = i
        for (let step = 0; step < filtered.length; step++) {
          next = (next + delta + filtered.length) % filtered.length
          if (!filtered[next]?.disabled) break
        }
        return next
      })
    }

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        move(1)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        move(-1)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const opt = filtered[activeIndex]
        if (opt && !opt.disabled) commit(opt.value)
      }
    }

    return (
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger
          ref={ref}
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-label={ariaLabel}
          aria-invalid={ariaInvalid}
          aria-required={required}
          onBlur={onBlur}
          disabled={disabled}
          className={cn(
            'flex h-10 w-full items-center justify-between gap-2 rounded-md border border-input bg-card pe-2 ps-3 text-sm transition-colors',
            // Keyboard focus shows the ring via focus-visible; a mouse click that opens the panel
            // does NOT trigger focus-visible (and focus then moves to the search box), so mirror
            // the Go border + ring while the panel is open.
            'focus-visible:outline-none focus-visible:border-[var(--ls-color-border-go-default)] focus-visible:[box-shadow:var(--ls-focus-ring)]',
            'data-[state=open]:border-[var(--ls-color-border-go-default)] data-[state=open]:[box-shadow:var(--ls-focus-ring)]',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'aria-[invalid=true]:border-[var(--ls-color-border-no-default)]',
            className,
          )}
        >
          <span className={cn('line-clamp-1 text-start', !selectedOption && 'text-muted-foreground')}>
            {triggerText}
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] overflow-hidden"
          onOpenAutoFocus={(e) => {
            // Focus the filter box, not the first row.
            e.preventDefault()
            ;(e.currentTarget as HTMLElement)
              .querySelector<HTMLInputElement>('input')
              ?.focus()
          }}
        >
          <div className="flex items-center gap-2 border-b px-3">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActiveIndex(0)
              }}
              onKeyDown={onKeyDown}
              placeholder={searchPlaceholder ?? t('common.searchPlaceholder')}
              className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              {t('common.noResults')}
            </p>
          ) : (
            <ul
              ref={listRef}
              role="listbox"
              className="max-h-60 overflow-y-auto p-1.5 [scrollbar-width:thin]"
            >
              {filtered.map((o, i) => {
                const isSelected = o.value === selected
                const isActive = i === activeIndex
                return (
                  <li key={o.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={o.disabled}
                      onClick={() => commit(o.value)}
                      onMouseMove={() => setActiveIndex(i)}
                      className={cn(
                        'relative flex w-full cursor-pointer select-none items-center gap-2 rounded-md px-2.5 py-2 text-start text-sm outline-none',
                        isActive && 'bg-accent text-accent-foreground',
                        isSelected && 'font-medium text-go',
                        o.disabled && 'pointer-events-none opacity-50',
                      )}
                    >
                      <Check
                        className={cn('size-4 shrink-0 text-go', !isSelected && 'invisible')}
                      />
                      <span className="line-clamp-1 flex-1">{o.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </PopoverContent>
      </Popover>
    )
  },
)
