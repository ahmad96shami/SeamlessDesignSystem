import { MemoryRouter } from 'react-router-dom'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { useAuthStore } from '@/stores/authStore'
import type { Role } from '@/types/auth'

const ROLES: { value: Role; label: string }[] = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Manager', label: 'Manager' },
  { value: 'Salesman', label: 'Salesman' },
]

/**
 * Showcase for the App Side Nav. A role switch drives the shared auth store so
 * both previews re-filter their role-gated entries live (Routes, Driver
 * Tracking, Master data, Users). Each preview gets its own in-memory router so
 * the NavLink active state + group-drawer navigation work without touching the
 * page URL.
 */
export function SideNavShowcase() {
  const role = useAuthStore((s) => s.role)
  const setRole = useAuthStore((s) => s.setRole)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Role
        </span>
        <SegmentedControl options={ROLES} value={role} onChange={setRole} aria-label="Role" />
        <span className="text-sm text-muted-foreground">
          Role-gated entries (Routes, Driver Tracking, Master data, Users) appear per role.
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Expanded — labels always visible (the mobile-drawer presentation). Tap a
            group (Transactions / Drivers / Setup) to slide its in-menu drawer. */}
        <div>
          <div className="mb-2 text-sm font-medium">Expanded · tap a group</div>
          <div className="h-[34rem] w-60 overflow-hidden rounded-lg border">
            <MemoryRouter initialEntries={['/customers']}>
              <AppSidebar />
            </MemoryRouter>
          </div>
        </div>

        {/* Rail — 64px icon strip that expands to ~240px only while hovered, floating
            over the page (the real App Frame behavior from AppShell). */}
        <div>
          <div className="mb-2 text-sm font-medium">Rail · hover to expand</div>
          <div className="relative h-[34rem] w-full overflow-hidden rounded-lg border bg-background">
            <MemoryRouter initialEntries={['/customers']}>
              <aside className="group/nav absolute inset-y-0 start-0 z-30 w-16 overflow-hidden shadow-none transition-[width,box-shadow] duration-200 ease-out hover:w-60 hover:shadow-xl motion-reduce:transition-none">
                <AppSidebar expandOnHover />
              </aside>
              <div className="ms-16 flex h-full items-start p-4 text-sm text-muted-foreground">
                Page content — the rail floats over this when expanded.
              </div>
            </MemoryRouter>
          </div>
        </div>
      </div>
    </div>
  )
}
