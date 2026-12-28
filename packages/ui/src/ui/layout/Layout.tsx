import { Header } from '../header/Header'
import type { LayoutProps } from './Layout.types'

export const Layout = ({ header, children }: LayoutProps) => (
  <div onDragStartCapture={(event) => event.preventDefault()}>
    <Header {...header} />
    <main>{children}</main>
  </div>
)
