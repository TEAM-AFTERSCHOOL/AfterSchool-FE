import { Button } from '../Button/Button'
import type { HeaderProps } from './Header.types'
import { AdminMenu } from './AdminMenu'

export const Header = ({ name, studentNumber, role }: HeaderProps) => {
  return (
    <header className="border-line-default flex h-[64px] items-center border-b">
      <div className="mx-auto flex w-[80%] items-center justify-between">
        <div className="flex gap-[64px]">
          <img src={'/Logo/LogoWithText.svg'} alt="AFTERSCHOOL" className="h-[24px] w-[116px]" />
          {role === 'ADMIN' ? <AdminMenu /> : null}
        </div>
        <div className="flex items-center gap-[24px]">
          <div className="text-[16px] font-bold">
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
