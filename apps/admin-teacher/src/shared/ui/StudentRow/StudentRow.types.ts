import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface StudentRowProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'onClick'
> {
  studentNumber: string | number
  name: string
  removeIcon?: ReactNode
  onRemove?: () => void
}
