export interface MenuProps {
  text: '교직원 코드 발급' | '로그아웃'
}

export const Menu = ({ text }: MenuProps) => {
  return (
    <button
      type="button"
      className="text-text-sub hover:bg-surface-hover focus-visible:outline-line-focus flex h-[48px] cursor-pointer items-center self-stretch rounded-[8px] px-[16px] text-left font-sans text-[16px] leading-[165%] font-normal whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2"
    >
      {text}
    </button>
  )
}
