import { Menu } from './Menu'

const MenuItem = ['교직원 코드 발급', '로그아웃'] as const

export const AdminHeaderDropDown = () => {
  return (
    <div className="border-line-default bg-surface-page mt-[12px] flex w-[160px] flex-col items-start rounded-[12px] border p-[4px] shadow-[0_2px_6px_-2px_rgba(16,24,40,0.06),0_4px_12px_-2px_rgba(16,24,40,0.10)]">
      {MenuItem.map((item) => (
        <Menu text={item} key={item} />
      ))}
    </div>
  )
}
