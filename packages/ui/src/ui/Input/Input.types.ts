import type { InputHTMLAttributes, ReactNode } from 'react'

export type InputStatus = 'none' | 'info' | 'error' | 'success'
export type InputState = 'default' | 'disabled'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  type?: 'text' | 'email'
  label?: string
  message?: string
  status?: InputStatus
  state?: InputState
  showLabel?: boolean
  showHelper?: boolean
  clearButton?: boolean
  passwordToggle?: boolean
  leadingIcon?: ReactNode
  clearIcon?: ReactNode
  passwordIcon?: ReactNode
  action?: ReactNode
}
