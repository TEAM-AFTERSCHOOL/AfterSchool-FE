import { Button } from '../Button/Button'
import type { HeaderProps } from './Header.types'
import { AdminMenu } from './AdminMenu'

export const Header = ({ name, studentNumber, role, onLogoClick }: HeaderProps) => {
  return (
    <header className="border-line-default flex h-[64px] items-center border-b">
      <div className="mx-auto flex w-[80%] items-center justify-between">
        <div className="flex gap-[64px]">
          <button
            type="button"
            onClick={onLogoClick}
            aria-label="메인화면으로 이동"
            draggable={false}
            className="focus-visible:outline-line-focus cursor-pointer rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <img
              src="/Logo/LogoWithText.svg"
              alt="AFTERSCHOOL"
              draggable={false}
              className="h-[24px] w-[116px]"
            />
          </button>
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
