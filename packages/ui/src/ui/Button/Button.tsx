import type { ButtonProps } from './Button.types'

export const Button = ({
  onClick,
  text,
  backgroundColor,
  fontColor,
  icon,
  borderColor,
  bold = false,
  height = 40,
  fontSize = 14,
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={`flex cursor-pointer items-center justify-center gap-[8px] rounded-[8px] px-[16px] ${bold ? 'font-bold' : 'font-normal'} ${backgroundColor} ${fontColor} ${borderColor ? `border ${borderColor}` : ''}`}
      style={{ height, fontSize }}
      onClick={onClick}
    >
      {icon ? <img src={icon} alt="" className="h-[16px] w-[16px]" /> : null}
      <span>{text}</span>
    </button>
  )
}
