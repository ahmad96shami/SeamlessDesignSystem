import { create } from 'zustand'
import type { Role } from '@/types/auth'

/**
 * Minimal auth store for the design system: the side nav only reads `role` to
 * filter role-gated entries. The showcase exposes `setRole` so you can preview
 * how the nav changes per role. (The real app wires this to the session/JWT.)
 */
interface AuthState {
  role: Role
  setRole: (role: Role) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  role: 'Admin',
  setRole: (role) => set({ role }),
}))
