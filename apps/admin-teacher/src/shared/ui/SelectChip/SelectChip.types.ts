import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface SelectChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  selected?: boolean
  width?: number
}
