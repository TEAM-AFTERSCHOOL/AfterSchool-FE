interface ButtonProps {
  onClick: () => void
  text: string
  backgroundColor: string
  fontColor: string
  icon?: string
  borderColor?: string
  bold?: boolean
  width?: number
  height?: number
  fontSize?: number
}

export const Button = ({
  onClick,
  text,
  backgroundColor,
  fontColor,
  icon,
  borderColor,
  bold = false,
  width = 106,
  height = 40,
  fontSize = 14,
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={`flex cursor-pointer items-center justify-center gap-[8px] rounded-[8px] ${bold ? 'font-bold' : 'font-normal'} ${backgroundColor} ${fontColor} ${borderColor ? `border ${borderColor}` : ''}`}
      style={{ width, height, fontSize }}
      onClick={onClick}
    >
      {icon ? <img src={icon} alt="" className="h-[16px] w-[16px]" /> : null}
      <p>{text}</p>
    </button>
  )
}
