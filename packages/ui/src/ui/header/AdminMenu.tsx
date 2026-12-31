import { useState } from 'react'

const MenuList = ['강좌 관리', '학생 · 수강료 관리', '수강 신청 기간 설정', '설문 관리']

interface AdminMenuProps {
  activeMenu?: string
  onMenuChange?: (menu: string) => void
}

export const AdminMenu = ({ activeMenu, onMenuChange }: AdminMenuProps) => {
  const [menu, setMenu] = useState('강좌 관리')
  const selectedMenu = activeMenu ?? menu

  return (
    <div className="flex gap-[12px]">
      {MenuList.map((item) => (
        <button
          key={item}
          type="button"
          className={`cursor-pointer px-[24px] ${selectedMenu === item ? 'text-text-strong font-bold' : 'text-text-sub'}`}
          onClick={() => {
            setMenu(item)
            onMenuChange?.(item)
          }}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
