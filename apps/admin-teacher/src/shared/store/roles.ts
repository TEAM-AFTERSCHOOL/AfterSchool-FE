import { create } from 'zustand'
import type { RoleType } from '../RoleType'

interface RoleState {
  role: RoleType
  setRole: (role: RoleType) => void
}

const useRoleStore = create<RoleState>((set) => ({
  role: 'TEACHER',
  setRole: (role) => set({ role }),
}))

export default useRoleStore
