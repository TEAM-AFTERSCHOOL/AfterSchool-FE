interface ButtonProps {
  onClick: () => void
  text: string
  /** 아이콘 경로. 주면 글자 왼쪽에 표시됩니다. 예: '/Logout.svg' */
  icon?: string
  /** Tailwind 배경 클래스. 예: 'bg-brand-base' */
  bgColor?: string
  /** Tailwind 글자색 클래스. 예: 'text-text-on-brand' */
  fontColor?: string
  /** Tailwind 테두리 클래스. 주면 테두리가 생깁니다. 예: 'border-line-default' */
  border?: string
  /** px 단위. Tailwind 는 변수로 클래스를 못 만들어 style 로 넣습니다. */
  width?: number
  height?: number
  fontSize?: number
}

export const Button = ({
  onClick,
  text,
  icon,
  bgColor = 'bg-button-secondary-bg',
  fontColor = 'text-text-strong',
  border,
  width = 106,
  height = 40,
  fontSize = 14,
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={`flex cursor-pointer items-center justify-center gap-[8px] rounded-[8px] font-bold ${bgColor} ${fontColor} ${border ? `border ${border}` : ''}`}
      style={{ width, height, fontSize }}
      onClick={onClick}
    >
      {icon ? <img src={icon} alt="" className="h-[16px] w-[16px]" /> : null}
      <p>{text}</p>
    </button>
  )
}
