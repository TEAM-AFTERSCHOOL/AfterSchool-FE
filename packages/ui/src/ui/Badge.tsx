export interface BadgeProps {
  text: string
  backgroundColor: string
  fontColor?: string
  borderColor?: string
}

export const Badge = ({
  text,
  backgroundColor,
  fontColor = 'text-text-on-brand',
  borderColor,
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center h-[35px] rounded-full px-[20px] py-[8px] text-[14px] font-normal ${backgroundColor} ${fontColor} ${borderColor ? `border ${borderColor}` : ''}`}
    >
      {text}
    </span>
  )
}
