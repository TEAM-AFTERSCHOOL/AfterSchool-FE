import type { ReactNode } from 'react'
import type { HeaderProps } from '../header/Header.types.ts'

export type LayoutProps = {
  header: HeaderProps
  children?: ReactNode
}
