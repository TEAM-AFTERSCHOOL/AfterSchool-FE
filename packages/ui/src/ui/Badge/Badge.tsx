import type { BadgeProps } from './Badge.types'

export const Badge = ({
  text,
  backgroundColor,
  fontColor = 'text-text-on-brand',
  borderColor,
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex h-[35px] items-center rounded-full px-[20px] py-[8px] text-[14px] font-normal ${backgroundColor} ${fontColor} ${borderColor ? `border ${borderColor}` : ''}`}
    >
      {text}
    </span>
  )
}
