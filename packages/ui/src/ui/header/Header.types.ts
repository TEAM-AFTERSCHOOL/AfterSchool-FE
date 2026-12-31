import type { Role } from '@afterschool/types'
import type { ReactNode } from 'react'

export type HeaderProps = (
  | { role: 'STUDENT'; name: string; studentNumber: number }
  | { role: Exclude<Role, 'STUDENT'>; name: string; studentNumber?: never }
) & {
  onLogoClick?: () => void
  adminDropdown?: ReactNode
  activeAdminMenu?: string
  onAdminMenuChange?: (menu: string) => void
}
