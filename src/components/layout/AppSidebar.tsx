import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Icon } from '@/components/ui/icon'
import { NAV_TREE, isNavGroup, type NavEntry, type NavGroup, type NavLeaf } from '@/config/nav'
import { useAuthStore } from '@/stores/authStore'

interface AppSidebarProps {
  /**
   * Rail mode: labels stay hidden and only fade in while the parent
   * `group/nav` rail is hovered (desktop). When false (the mobile drawer)
   * labels are always visible. In rail mode the group drawer is also tied to
   * hover — it closes when the pointer leaves the menu.
   */
  expandOnHover?: boolean
  /** Called when a nav link is activated — used to close the mobile drawer. */
  onNavigate?: () => void
}

/** Shared row chrome — same metrics for leaf links and group buttons. */
const ROW =
  'relative flex h-11 w-full items-center gap-3.5 overflow-hidden rounded-md px-5 text-[15px] font-normal transition-colors'
/** Drawer children: same flush full-width chrome, but a smaller, lighter label. */
const ROW_COMPACT =
  'relative flex h-11 w-full items-center gap-3.5 overflow-hidden rounded-md px-5 text-[13px] font-medium transition-colors'

/**
 * App Side Nav. Home, Customers, Items and Reports route directly; Transactions,
 * Drivers and Setup are groups. Tapping a group slides an in-menu drawer (~176px,
 * full height) over the label column — keeping the icon strip visible — that
 * lists the group's children, and auto-navigates to the group's first child.
 *
 * The open group is remembered: when the pointer leaves, the rail collapses
 * back to its 64px icon strip (so the menu visually shrinks) but the drawer
 * stays open in state, so hovering back re-reveals it. It closes only on Escape
 * or when a single top-level item (Home/Customers/Items/Reports) is opened. The
 * width/overlay live in `AppShell`, which positions the rail absolutely so it
 * floats over the page rather than reflowing it.
 */
export function AppSidebar({ expandOnHover = false, onNavigate }: AppSidebarProps) {
  const role = useAuthStore((s) => s.role)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [openId, setOpenId] = useState<string | null>(null)

  // Filter leaves by role; for groups, filter children and drop empty groups.
  const entries = NAV_TREE.flatMap<NavEntry>((entry) => {
    if (isNavGroup(entry)) {
      const children = entry.children.filter((c) => !c.roles || (role && c.roles.includes(role)))
      return children.length ? [{ ...entry, children }] : []
    }
    return !entry.roles || (role && entry.roles.includes(role)) ? [entry] : []
  })

  const openGroup = entries.find((e) => isNavGroup(e) && e.id === openId) as NavGroup | undefined
  const drawerOpen = !!openGroup

  // Close the drawer on Escape (single-item taps close it via selectLeaf).
  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [drawerOpen])

  const isChildActive = (group: NavGroup) =>
    group.children.some((c) => pathname === c.to || pathname.startsWith(`${c.to}/`))

  // Tapping a group opens its drawer and auto-selects its first child. Tapping
  // the already-open group is a no-op (it stays open).
  const selectGroup = (group: NavGroup) => {
    if (openId === group.id) return
    setOpenId(group.id)
    navigate(group.children[0].to)
  }

  // Single items navigate and dismiss any open drawer.
  const selectLeaf = () => {
    setOpenId(null)
    onNavigate?.()
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden border-e border-sidebar-border bg-sidebar text-sidebar-foreground">
      <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-0 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="space-y-1">
          {entries.map((entry) =>
            isNavGroup(entry) ? (
              <NavGroupRow
                key={entry.id}
                group={entry}
                active={isChildActive(entry) || openId === entry.id}
                expanded={openId === entry.id}
                labelHidden={drawerOpen}
                expandOnHover={expandOnHover}
                onClick={() => selectGroup(entry)}
              />
            ) : (
              <NavLeafRow
                key={entry.to}
                item={entry}
                labelHidden={drawerOpen}
                expandOnHover={expandOnHover}
                onNavigate={selectLeaf}
              />
            ),
          )}
        </ul>
      </nav>

      {/* In-menu group drawer — slides over the label column (keeps the 64px
          icon strip), ~176px wide and full height. Slides from the inline-end
          edge toward the icons (left→right in RTL). It stays open while the
          pointer is over the menu; picking a child keeps it open. */}
      <div
        aria-hidden={!drawerOpen}
        className={cn(
          'absolute inset-y-0 start-16 z-20 w-44 border-s border-sidebar-border bg-sidebar transition-transform duration-200 ease-out motion-reduce:transition-none',
          drawerOpen
            ? 'translate-x-0'
            : 'pointer-events-none translate-x-full rtl:-translate-x-full',
        )}
      >
        {openGroup && (
          <div className="flex h-full flex-col py-4">
            {/* Children use the same flush, full-width chrome as the rail rows
                (no padding around, no glyph). Clicking keeps the drawer open. */}
            <ul className="space-y-1">
              {openGroup.children.map((child) => (
                <NavLeafRow
                  key={child.to}
                  item={child}
                  labelHidden={false}
                  expandOnHover={false}
                  onNavigate={onNavigate}
                  compact
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

/** Label that fades in on hover (rail mode) and hides while the drawer is open. */
function navLabelClass(labelHidden: boolean, expandOnHover: boolean) {
  return cn(
    'min-w-0 flex-1 truncate text-start transition-opacity duration-200',
    labelHidden
      ? 'opacity-0'
      : expandOnHover
        ? 'opacity-0 group-hover/nav:opacity-100'
        : 'opacity-100',
  )
}

function NavLeafRow({
  item,
  labelHidden,
  expandOnHover,
  onNavigate,
  compact = false,
}: {
  item: NavLeaf
  labelHidden: boolean
  expandOnHover: boolean
  onNavigate?: () => void
  /** Drawer children: smaller label and no leading glyph (icons live on the rail). */
  compact?: boolean
}) {
  const { t } = useTranslation()
  return (
    <li>
      <NavLink
        to={item.to}
        end={item.to === '/'}
        onClick={onNavigate}
        title={t(item.labelKey)}
        className={({ isActive }) =>
          cn(
            compact ? ROW_COMPACT : ROW,
            isActive
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-sidebar-foreground hover:bg-sidebar-accent/50',
          )
        }
      >
        {({ isActive }) => (
          <>
            {isActive && <span className="absolute inset-y-1 end-0 w-0.5 rounded-full bg-primary" />}
            {!compact && <Icon name={item.icon} size={20} className="shrink-0" />}
            <span className={navLabelClass(labelHidden, expandOnHover)}>{t(item.labelKey)}</span>
          </>
        )}
      </NavLink>
    </li>
  )
}

function NavGroupRow({
  group,
  active,
  expanded,
  labelHidden,
  expandOnHover,
  onClick,
}: {
  group: NavGroup
  active: boolean
  expanded: boolean
  labelHidden: boolean
  expandOnHover: boolean
  onClick: () => void
}) {
  const { t } = useTranslation()
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        title={t(group.labelKey)}
        aria-haspopup="menu"
        aria-expanded={expanded}
        className={cn(
          ROW,
          active
            ? 'bg-sidebar-accent text-sidebar-accent-foreground'
            : 'text-sidebar-foreground hover:bg-sidebar-accent/50',
        )}
      >
        {active && <span className="absolute inset-y-1 end-0 w-0.5 rounded-full bg-primary" />}
        <Icon name={group.icon} size={20} className="shrink-0" />
        <span className={navLabelClass(labelHidden, expandOnHover)}>{t(group.labelKey)}</span>
      </button>
    </li>
  )
}
