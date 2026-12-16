interface ButtonProps {
  onClick: () => void
  text: string
  icon?: string
  bold?: boolean
  bgColor?: string
  fontColor?: string
  border?: string
  width?: number
  height?: number
  fontSize?: number
}

export const Button = ({
  onClick,
  text,
  icon,
  bold = false,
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
      className={`flex cursor-pointer items-center justify-center gap-[8px] rounded-[8px] ${bold ? 'font-bold' : 'font-normal'} ${bgColor} ${fontColor} ${border ? `border ${border}` : ''}`}
      style={{ width, height, fontSize }}
      onClick={onClick}
    >
      {icon ? <img src={icon} alt="" className="h-[16px] w-[16px]" /> : null}
      <p>{text}</p>
    </button>
  )
}
