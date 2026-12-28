import type { ButtonProps } from './Button.types'

export const Button = ({
  onClick,
  type = 'button',
  disabled = false,
  text,
  backgroundColor,
  fontColor,
  icon,
  borderColor,
  bold = false,
  height = 40,
  fontSize = 14,
  radius = 8,
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`flex items-center justify-center gap-[8px] px-[16px] leading-[130%] ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${bold ? 'font-bold' : 'font-normal'} ${backgroundColor} ${fontColor} ${borderColor ? `border ${borderColor}` : ''}`}
      style={{ height, fontSize, borderRadius: radius }}
      onClick={onClick}
    >
      {icon ? <img src={icon} alt="" className="h-[16px] w-[16px]" /> : null}
      <span>{text}</span>
    </button>
  )
}
