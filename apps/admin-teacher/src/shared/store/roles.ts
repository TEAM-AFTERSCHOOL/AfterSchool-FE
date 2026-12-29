import type { Role } from '@afterschool/types'
import { create } from 'zustand'

//role에서 학생 제외한 어드민과 선생님만 저장
export type AdminTeacherRole = Exclude<Role, 'STUDENT'>

interface RoleState {
  role: AdminTeacherRole
  setRole: (role: AdminTeacherRole) => void
}

const useRoleStore = create<RoleState>((set) => ({
  role: 'TEACHER',
  setRole: (role) => set({ role }),
}))

export default useRoleStore
