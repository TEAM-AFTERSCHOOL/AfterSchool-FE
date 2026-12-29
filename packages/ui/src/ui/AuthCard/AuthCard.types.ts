import type { ReactNode } from 'react'

export interface AuthCardProps {
  title: ReactNode
  description?: string
  children: ReactNode
  onBack?: () => void
}
