import { useState, type ComponentProps, type ReactNode } from 'react'
import { Bot, Check, Info, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { DatePicker, DateRangePicker } from '@/components/ui/date-picker'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { SearchableSelect } from '@/components/ui/searchable-select'
import {
  SelectMenu,
  SelectMenuContent,
  SelectMenuGroup,
  SelectMenuItem,
  SelectMenuLabel,
  SelectMenuSeparator,
  SelectMenuTrigger,
  SelectMenuValue,
} from '@/components/ui/select-menu'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SideNavShowcase } from '@/components/layout/SideNavShowcase'

/**
 * Living reference for the Lightspeed Helios design language as adopted onto
 * our Tailwind v4 / shadcn stack. Renders the raw token palette, the shadcn
 * semantic bridge, type scale, and every restyled primitive. Toggle the header
 * theme button to review light/dark. Dev/design reference only.
 */
export function DesignSystemPage() {
  const [date, setDate] = useState('2026-06-22')
  const [range, setRange] = useState({ from: '2026-06-01', to: '2026-06-22' })
  const [customer, setCustomer] = useState('')
  const [searchCustomer, setSearchCustomer] = useState('')
  return (
    <div className="mx-auto max-w-5xl space-y-10 pb-16">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">نظام التصميم — Lightspeed Helios</h1>
        <p className="text-sm text-muted-foreground">
          Design tokens from <code>@lightspeed/design-system-tokens</code> (unified theme), bridged
          onto our shadcn primitives. Use the theme toggle in the header to preview dark mode.
        </p>
      </header>

      {/* ---------------------------------------------------------------- Colors */}
      <Section
        title="Status colors"
        description="Six Helios families. Each: subtle tint → soft → default → strong."
      >
        <Panel className="space-y-6">
          {FAMILIES.map(([key, label]) => (
            <div key={key} className="space-y-2">
              <div className="text-sm font-medium">{label}</div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STEPS.map((step) => (
                  <Swatch
                    key={step}
                    name={step}
                    varName={`--ls-color-bg-${key}-${step}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </Panel>
      </Section>

      <Section title="Neutrals & surfaces" description="Backdrop → edge → top layering, fg, borders.">
        <Panel>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {NEUTRALS.map((v) => (
              <Swatch key={v} name={v.replace('--ls-color-', '')} varName={v} />
            ))}
          </div>
        </Panel>
      </Section>

      <Section
        title="Semantic tokens (shadcn bridge)"
        description="The aliases every primitive reads — proof the remap flows through utilities."
      >
        <Panel>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SEMANTIC.map(([cls, label]) => (
              <div
                key={label}
                className={`flex h-16 items-center justify-center rounded-md text-xs font-medium ${cls}`}
              >
                {label}
              </div>
            ))}
          </div>
        </Panel>
      </Section>

      {/* ------------------------------------------------------------ Typography */}
      <Section title="Typography" description="Lato (Latin) with Almarai Arabic fallback; Fira Mono.">
        <Panel className="space-y-3">
          <p className="text-3xl font-black">Display / Lato Black 900 — العنوان الرئيسي</p>
          <p className="text-2xl font-bold">Heading / Lato Bold 700 — عنوان فرعي</p>
          <p className="text-base">Body / Lato Regular 400 — نص الفقرة الأساسي للقراءة.</p>
          <p className="text-sm text-muted-foreground">
            Muted / 14px — secondary helper text · نص ثانوي مساعد
          </p>
          <p className="font-mono text-sm">Mono / Fira Mono — TRX3-000001 · 1,234.56</p>
        </Panel>
      </Section>

      {/* --------------------------------------------------------------- Buttons */}
      <Section title="Buttons" description="Solid Go primary; variants, sizes, and states.">
        <Panel className="space-y-5">
          <Row label="Variants">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </Row>
          <Row label="Sizes">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="add">
              <Plus />
            </Button>
          </Row>
          <Row label="With icon / disabled">
            <Button>
              <Plus /> New invoice
            </Button>
            <Button variant="outline">
              <Check /> Confirm
            </Button>
            <Button disabled>Disabled</Button>
            <Button variant="destructive" disabled>
              <Trash2 /> Delete
            </Button>
          </Row>
        </Panel>
      </Section>

      {/* ---------------------------------------------------------------- Badges */}
      <Section title="Badges" description="Status families as subtle tint + readable fg + soft border.">
        <Panel>
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="muted">Muted</Badge>
            <Badge variant="go">Go</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="ai">
              <Bot className="size-3" /> AI
            </Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </Panel>
      </Section>

      {/* ----------------------------------------------------------- Form fields */}
      <Section title="Form controls" description="Flat fields; focus = Go border + soft indigo ring.">
        <Panel className="grid max-w-2xl gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="ds-input">Text input</Label>
            <Input id="ds-input" placeholder="اكتب هنا… / type here" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-select">Select (native)</Label>
            <Select id="ds-select" defaultValue="">
              <option value="" disabled>
                اختر… / choose
              </option>
              <option value="1">تجزئة / Retail</option>
              <option value="2">جملة / Wholesale</option>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-selectmenu">Custom drop list</Label>
            <SelectMenu value={customer} onValueChange={setCustomer}>
              <SelectMenuTrigger id="ds-selectmenu" aria-label="Custom drop list">
                <SelectMenuValue placeholder="اختر عميلًا… / choose a customer" />
              </SelectMenuTrigger>
              <SelectMenuContent>
                <SelectMenuGroup>
                  <SelectMenuLabel>تجزئة / Retail</SelectMenuLabel>
                  <SelectMenuItem value="nour">بقالة النور</SelectMenuItem>
                  <SelectMenuItem value="baraka">متجر البركة</SelectMenuItem>
                  <SelectMenuItem value="amal">مينى ماركت الأمل</SelectMenuItem>
                </SelectMenuGroup>
                <SelectMenuSeparator />
                <SelectMenuGroup>
                  <SelectMenuLabel>جملة / Wholesale</SelectMenuLabel>
                  <SelectMenuItem value="salam">مؤسسة السلام للتجارة</SelectMenuItem>
                  <SelectMenuItem value="rayan" disabled>
                    شركة الريان (موقوف)
                  </SelectMenuItem>
                </SelectMenuGroup>
              </SelectMenuContent>
            </SelectMenu>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-searchable">Searchable select</Label>
            <SearchableSelect
              id="ds-searchable"
              value={searchCustomer}
              onValueChange={setSearchCustomer}
              placeholder="اختر عميلًا… / search a customer"
              searchPlaceholder="ابحث بالاسم… / search by name"
              aria-label="Searchable select"
            >
              <option value="">اختر… / choose</option>
              <option value="nour">بقالة النور</option>
              <option value="baraka">متجر البركة</option>
              <option value="amal">مينى ماركت الأمل</option>
              <option value="salam">مؤسسة السلام للتجارة</option>
              <option value="rayan" disabled>
                شركة الريان (موقوف)
              </option>
            </SearchableSelect>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-textarea">Textarea</Label>
            <Textarea id="ds-textarea" placeholder="ملاحظة… / note" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-disabled">Disabled</Label>
            <Input id="ds-disabled" disabled placeholder="Disabled field" />
          </div>
        </Panel>
      </Section>

      {/* ------------------------------------------------------------ Date picker */}
      <Section
        title="Date picker"
        description="react-day-picker on a Popover; Go-indigo selection, range mode, RTL + Arabic locale."
      >
        <Panel className="grid max-w-2xl gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="ds-date">Single date</Label>
            <DatePicker id="ds-date" value={date} onChange={setDate} placeholder="Pick a date" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-range">Date range</Label>
            <DateRangePicker
              id="ds-range"
              from={range.from}
              to={range.to}
              onChange={setRange}
              placeholder="Pick a range"
            />
          </div>
        </Panel>
      </Section>

      {/* ----------------------------------------------------------------- Cards */}
      <Section title="Cards" description="Flat Helios surface — subtle border, 5px radius, near-flat shadow.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Sales summary</CardTitle>
              <CardDescription>Last 30 days · آخر ٣٠ يومًا</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2,598.40</div>
              <p className="mt-1 text-sm text-muted-foreground">8 documents</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm">View</Button>
              <Button size="sm" variant="outline">
                Export
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Receivables</CardTitle>
              <CardDescription>Across all customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-3xl font-bold">47,481.00</div>
              <div className="flex gap-2">
                <Badge variant="warning">2 over limit</Badge>
                <Badge variant="success">On track</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* --------------------------------------------------------------- Dialog */}
      <Section
        title="Dialog"
        description="Centered modal with a header and footer pinned to the top/bottom of the panel. When the body overflows, soft scroll-shadows fade in just under the header and just above the footer — and fade back out once you reach that end. They stay flush (no shadow) whenever the content fits."
      >
        <Panel className="flex flex-wrap items-center gap-3">
          {/* Long body → the header & footer pin and the scroll-shadows show. */}
          <Dialog>
            <DialogTrigger asChild>
              <Button>Scrolling dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>تعديل العميل / Edit customer</DialogTitle>
                <DialogDescription>
                  Scroll the body — a shadow appears under this header and above the footer.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                {DIALOG_FIELDS.map((f) => (
                  <div key={f.id} className="grid gap-1.5">
                    <Label htmlFor={f.id}>{f.label}</Label>
                    <Input id={f.id} placeholder={f.placeholder} />
                  </div>
                ))}
                <div className="grid gap-1.5">
                  <Label htmlFor="ds-dlg-notes">ملاحظات / Notes</Label>
                  <Textarea id="ds-dlg-notes" placeholder="…" />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button>Save changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Short body → fits without scrolling, so the bars sit flush with no shadow. */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Short dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog title</DialogTitle>
                <DialogDescription>
                  Helios elevation — soft large shadow on a flat surface.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-1.5 py-2">
                <Label htmlFor="ds-dlg">Name</Label>
                <Input id="ds-dlg" placeholder="…" />
              </div>
              <DialogFooter className="gap-2">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Panel>
      </Section>

      {/* ------------------------------------------------------- Overlays / feedback */}
      <Section title="Overlays & feedback" description="Alert dialog, dropdown, toasts, skeleton.">
        <Panel className="flex flex-wrap items-center gap-3">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash2 /> Delete…
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this record?</AlertDialogTitle>
                <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Archive</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="secondary"
            onClick={() => toast('Sync in progress', { description: 'Updating 12 records…' })}
          >
            Neutral toast
          </Button>
          <Button variant="secondary" onClick={() => toast.success('Saved successfully')}>
            Success toast
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              toast.warning('Low stock', { description: 'Only 3 units of SKU-204 remain.' })
            }
          >
            Warning toast
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              toast.error('Something went wrong', {
                description: 'The record could not be saved.',
                action: { label: 'Retry', onClick: () => toast.success('Saved successfully') },
              })
            }
          >
            Error toast
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.info('Heads up', { description: 'A new report is available.' })}
          >
            Info toast
          </Button>

          <div className="flex items-center gap-2">
            <Skeleton className="size-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </Panel>
      </Section>

      {/* --------------------------------------------------------------- Tooltip */}
      <Section
        title="Tooltip"
        description="Helios-style inverted bubble with an arrow — hover or focus a trigger. Opens after a short delay; Esc dismisses."
      >
        <Panel className="flex flex-wrap items-center gap-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>Documents older than 30 days are archived automatically.</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="ghost" aria-label="More info">
                <Info />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Net = sales − returns + collections.</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Below</Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">يظهر أسفل الزر — يدعم الاتجاهين</TooltipContent>
          </Tooltip>
        </Panel>
      </Section>

      {/* ----------------------------------------------------------------- Table */}
      <Section title="Table" description="Subtle row borders on a flat surface.">
        <Panel className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TABLE_ROWS.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono">{r.id}</TableCell>
                  <TableCell>{r.customer}</TableCell>
                  <TableCell>{r.total}</TableCell>
                  <TableCell>
                    <Badge variant={r.badge}>{r.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
      </Section>

      {/* -------------------------------------------------------- Radii & elevation */}
      <Section title="Radii & elevation" description="Helios uses tight radii and soft, restrained shadows.">
        <Panel className="space-y-6">
          <div>
            <div className="mb-2 text-sm font-medium">Radius</div>
            <div className="flex flex-wrap gap-4">
              {RADII.map(([cls, label]) => (
                <div key={label} className="space-y-1.5 text-center">
                  <div className={`size-16 border border-border bg-secondary ${cls}`} />
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-sm font-medium">Elevation</div>
            <div className="flex flex-wrap gap-6">
              {SHADOWS.map(([cls, label]) => (
                <div key={label} className="space-y-1.5 text-center">
                  <div className={`size-16 rounded-lg bg-card ${cls}`} />
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </Section>

      {/* ------------------------------------------------------------ Navigation */}
      <Section
        title="App Side Nav"
        description="Product navigation rail: an icon strip that expands on hover, role-aware entries, and in-menu group drawers (Transactions / Drivers / Setup). Switch the role to see entries filter."
      >
        <Panel>
          <SideNavShowcase />
        </Panel>
      </Section>
    </div>
  )
}

/* ----------------------------------------------------------------- local bits */

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-0.5">
        <h2 className="text-lg font-semibold">{title}</h2>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}

function Panel({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-lg border bg-card p-6 ${className}`}>{children}</div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

function Swatch({ name, varName }: { name: string; varName: string }) {
  return (
    <div className="space-y-1.5">
      <div
        className="h-14 w-full rounded-md border border-border"
        style={{ backgroundColor: `var(${varName})` }}
      />
      <div>
        <div className="text-xs font-medium">{name}</div>
        <code dir="ltr" className="block text-start text-[11px] text-muted-foreground">
          {varName}
        </code>
      </div>
    </div>
  )
}

const STEPS = ['highlight-default', 'soft', 'default', 'strong'] as const

const FAMILIES = [
  ['go', 'Go — brand'],
  ['success', 'Success'],
  ['warning', 'Warning'],
  ['no', 'No — danger'],
  ['ai', 'AI'],
  ['supplementary', 'Supplementary — info'],
] as const

const NEUTRALS = [
  '--ls-color-bg-neutral-backdrop',
  '--ls-color-bg-neutral-edge',
  '--ls-color-bg-neutral-sunken',
  '--ls-color-bg-neutral-top',
  '--ls-color-bg-neutral-inert-softer',
  '--ls-color-bg-neutral-inert-soft',
  '--ls-color-bg-neutral-inert-default',
  '--ls-color-bg-neutral-dark-default',
  '--ls-color-fg-neutral-default',
  '--ls-color-fg-neutral-soft',
  '--ls-color-border-neutral-soft',
  '--ls-color-border-neutral-strong',
]

const SEMANTIC: ReadonlyArray<readonly [string, string]> = [
  ['bg-background text-foreground border border-border', 'background / foreground'],
  ['bg-card text-card-foreground border border-border', 'card'],
  ['bg-primary text-primary-foreground', 'primary (Go)'],
  ['bg-secondary text-secondary-foreground', 'secondary'],
  ['bg-muted text-muted-foreground', 'muted'],
  ['bg-accent text-accent-foreground', 'accent'],
  ['bg-destructive text-destructive-foreground', 'destructive'],
  ['bg-popover text-popover-foreground border border-border', 'popover'],
]

// A realistic, long form body so the dialog overflows — the only way to see the
// sticky header/footer pin and the scroll-shadows fade in/out at the edges.
const DIALOG_FIELDS: ReadonlyArray<{ id: string; label: string; placeholder: string }> = [
  { id: 'ds-dlg-name', label: 'اسم العميل / Customer name', placeholder: 'بقالة النور' },
  { id: 'ds-dlg-phone', label: 'الهاتف / Phone', placeholder: '05xxxxxxxx' },
  { id: 'ds-dlg-email', label: 'البريد الإلكتروني / Email', placeholder: 'name@example.com' },
  { id: 'ds-dlg-vat', label: 'الرقم الضريبي / VAT number', placeholder: '3000xxxxxxxxxx3' },
  { id: 'ds-dlg-cr', label: 'السجل التجاري / CR number', placeholder: '101xxxxxxx' },
  { id: 'ds-dlg-address', label: 'العنوان / Address', placeholder: 'الرياض، حي…' },
  { id: 'ds-dlg-city', label: 'المدينة / City', placeholder: 'الرياض' },
  { id: 'ds-dlg-limit', label: 'حد الائتمان / Credit limit', placeholder: '10,000.00' },
  { id: 'ds-dlg-terms', label: 'مدة السداد / Payment terms (days)', placeholder: '30' },
  { id: 'ds-dlg-contact', label: 'مسؤول التواصل / Contact person', placeholder: 'أحمد' },
]

const RADII: ReadonlyArray<readonly [string, string]> = [
  ['rounded-sm', 'sm · 3px'],
  ['rounded-md', 'md · 4px'],
  ['rounded-lg', 'lg · 5px'],
  ['rounded-xl', 'xl · 6px'],
  ['rounded-full', 'full'],
]

const SHADOWS: ReadonlyArray<readonly [string, string]> = [
  ['shadow-xs', 'xs'],
  ['shadow-sm', 'sm'],
  ['shadow-md', 'md'],
  ['shadow-lg', 'lg'],
  ['shadow-xl', 'xl'],
]

const TABLE_ROWS: ReadonlyArray<{
  id: string
  customer: string
  total: string
  status: string
  badge: ComponentProps<typeof Badge>['variant']
}> = [
  { id: 'TRX3-000001', customer: 'بقالة النور', total: '139.20', status: 'مكتمل', badge: 'success' },
  { id: 'TRX5-000002', customer: 'متجر البركة', total: '168.20', status: 'مفتوح', badge: 'info' },
  { id: 'TRX3-000005', customer: 'مينى ماركت الأمل', total: '87.00', status: 'مخفي', badge: 'warning' },
]
