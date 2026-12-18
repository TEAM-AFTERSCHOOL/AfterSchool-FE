import type { ReactNode } from 'react'
import { Header, type HeaderProps } from '../header/Header'

type LayoutProps = {
  header: HeaderProps //헤더에 들어갈 사용자 정보 ex)이름, 학번 등
  children?: ReactNode
}

export const Layout = ({ header, children }: LayoutProps) => (
  <div>
    <Header {...header} />
    <main>{children}</main>
  </div>
)
