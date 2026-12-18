import type { Role } from '@afterschool/types'
import { Button } from '../Button'
import { AdminMenu } from './AdminMenu'

export type HeaderProps =
  | { role: 'STUDENT'; name: string; studentNumber: number }
  | { role: Exclude<Role, 'STUDENT'>; name: string; studentNumber?: never } // admin, teacher는 studentNumber를 사용하지 않음

export const Header = ({ name, studentNumber, role }: HeaderProps) => {
  return (
    <header className="flex h-[64px] border-b border-line-default items-center">
      <div className="flex w-[80%] justify-between items-center mx-auto">
        <div className="flex gap-[64px]">
          <img src={'/Logo/LogoWithText.svg'} alt="AFTERSCHOOL" className="w-[116px] h-[24px]" />
          {role === 'ADMIN' ? <AdminMenu /> : null}
        </div>
        <div className="flex items-center gap-[24px]">
          <div className="font-bold text-[16px]">
            {role === 'STUDENT' ? studentNumber : null} {name}
            {role === 'ADMIN' || role === 'TEACHER' ? ' 선생님' : null}
          </div>
          {/* 로그아웃 api 연동 후 클릭 시 로그아웃 기능 추가하기 */}
          <Button
            onClick={() => {}}
            text="로그아웃"
            icon="/Logout.svg"
            backgroundColor="bg-button-secondary-bg"
            fontColor="text-text-strong"
          />
        </div>
      </div>
    </header>
  )
}
