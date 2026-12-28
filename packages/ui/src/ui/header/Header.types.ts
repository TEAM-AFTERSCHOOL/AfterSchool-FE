import type { Role } from '@afterschool/types'

export type HeaderProps = (
  | { role: 'STUDENT'; name: string; studentNumber: number }
  | { role: Exclude<Role, 'STUDENT'>; name: string; studentNumber?: never }
) & { onLogoClick?: () => void }
