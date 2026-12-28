import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type CourseFormButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type CourseFormButtonSize = 'l' | 'm' | 's'

export interface CourseFormButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  label?: string
  variant?: CourseFormButtonVariant
  size?: CourseFormButtonSize
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}
