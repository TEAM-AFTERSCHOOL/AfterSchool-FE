import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface StudentSearchResultProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  studentNumber: string | number
  name: string
  addIcon?: ReactNode
  addLabel?: string
}
