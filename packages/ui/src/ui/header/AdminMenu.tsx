import { useState } from 'react'

const MenuList = ['강좌 관리', '학생 · 수강료 관리', '수강 신청 기간 설정', '설문 관리']

export const AdminMenu = () => {
  const [menu, setMenu] = useState('강좌 관리')

  return (
    <div className="flex gap-[12px]">
      {MenuList.map((item) => (
        <button
          key={item}
          type="button"
          //   aria-current={menu === item ? 'page' : undefined} 추후에 라우터 연결 시 추가
          className={`cursor-pointer px-[24px] ${menu === item ? 'text-text-strong font-bold' : 'text-text-sub'}`}
          onClick={() => setMenu(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
