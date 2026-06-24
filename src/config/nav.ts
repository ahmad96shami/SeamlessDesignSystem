import type { IconName } from '@/components/ui/icon'
import type { Role } from '@/types/auth'

/** A leaf entry that routes to a page when activated. */
export interface NavLeaf {
  to: string
  labelKey: string
  /** Seamless design-system glyph name — rendered filled in the side nav. */
  icon: IconName
  /** If set, only these roles see the item. */
  roles?: Role[]
}

/**
 * A nav group — has no route of its own. Tapping it slides an in-menu drawer
 * over the label column (keeping the icons) that lists its children.
 */
export interface NavGroup {
  /** Stable id (React key + open-drawer state). */
  id: string
  labelKey: string
  icon: IconName
  children: NavLeaf[]
}

export type NavEntry = NavLeaf | NavGroup

export const isNavGroup = (entry: NavEntry): entry is NavGroup => 'children' in entry

/**
 * Side-nav tree. Home, Customers, Items and Reports stay as single top-level
 * entries; Transactions, Drivers and Setup are groups whose children open in
 * the sliding in-menu drawer. A group with no role-visible children is hidden.
 */
export const NAV_TREE: NavEntry[] = [
  { to: '/', labelKey: 'nav.dashboard', icon: 'home' },
  { to: '/customers', labelKey: 'nav.customers', icon: 'customers' },
  {
    id: 'transactions',
    labelKey: 'nav.groups.transactions',
    icon: 'receipt',
    children: [
      { to: '/transactions', labelKey: 'nav.transactions', icon: 'receipt' },
      { to: '/stock', labelKey: 'nav.stock', icon: 'archive' },
    ],
  },
  { to: '/items', labelKey: 'nav.items', icon: 'tag' },
  {
    id: 'drivers',
    labelKey: 'nav.groups.drivers',
    icon: 'truck-delivery',
    children: [
      { to: '/routes', labelKey: 'nav.routes', icon: 'truck-delivery', roles: ['Admin', 'Manager'] },
      { to: '/live-map', labelKey: 'nav.liveMap', icon: 'map-marker', roles: ['Admin', 'Manager'] },
    ],
  },
  { to: '/reports', labelKey: 'nav.reports', icon: 'reports' },
  {
    id: 'setup',
    labelKey: 'nav.groups.setup',
    icon: 'settings',
    children: [
      { to: '/settings', labelKey: 'nav.settings', icon: 'settings' },
      { to: '/users', labelKey: 'nav.users', icon: 'account', roles: ['Admin'] },
      { to: '/master-data', labelKey: 'nav.masterData', icon: 'database', roles: ['Admin', 'Manager'] },
    ],
  },
]
