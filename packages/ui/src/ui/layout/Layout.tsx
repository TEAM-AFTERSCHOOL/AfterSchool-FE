import { Header } from '../header/Header'
import type { LayoutProps } from './Layout.types'

export const Layout = ({ header, children }: LayoutProps) => (
  <div>
    <Header {...header} />
    <main>{children}</main>
  </div>
)
