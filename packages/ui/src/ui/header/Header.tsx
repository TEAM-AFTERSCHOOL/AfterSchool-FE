import { useId, useState } from 'react'
import { Button } from '../Button/Button'
import type { HeaderProps } from './Header.types'
import { AdminMenu } from './AdminMenu'

export const Header = ({
  name,
  studentNumber,
  role,
  onLogoClick,
  adminDropdown,
  activeAdminMenu,
  onAdminMenuChange,
}: HeaderProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownId = useId()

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
          {role === 'ADMIN' ? (
            <AdminMenu activeMenu={activeAdminMenu} onMenuChange={onAdminMenuChange} />
          ) : null}
        </div>
        <div
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setDropdownOpen(false)
          }}
          className={`relative flex items-center ${role === 'ADMIN' ? 'gap-2' : 'gap-6'}`}
        >
          <div className="text-[16px] font-bold">
            {role === 'STUDENT' ? studentNumber : null} {name}
            {role === 'ADMIN' || role === 'TEACHER' ? ' 선생님' : null}
          </div>
          {/* 로그아웃 api 연동 후 클릭 시 로그아웃 기능 추가하기 */}
          {role === 'STUDENT' || role === 'TEACHER' ? (
            <Button
              onClick={() => {}}
              text="로그아웃"
              icon="/Logout.svg"
              backgroundColor="bg-button-secondary-bg"
              fontColor="text-text-strong"
            />
          ) : (
            <>
              <button
                type="button"
                aria-label="관리자 계정 메뉴"
                aria-expanded={dropdownOpen}
                aria-controls={dropdownId}
                onClick={() => setDropdownOpen((open) => !open)}
                className="focus-visible:outline-line-focus flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <img
                  src="/Header/BottomArr.svg"
                  alt=""
                  draggable={false}
                  className="h-[5px] w-[9px]"
                />
              </button>
              {dropdownOpen && adminDropdown ? (
                <div id={dropdownId} className="absolute top-[calc(100%+20px)] right-0 z-40">
                  {adminDropdown}
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </header>
  )
}
