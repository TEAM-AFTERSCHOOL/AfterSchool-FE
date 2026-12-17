export interface ChipProps {
  text: string
  selected?: boolean
  onClick: () => void
}

export const Chip = ({ text, selected = false, onClick }: ChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`flex cursor-pointer items-center justify-center rounded-full px-[16px] py-[4px] text-[16px] leading-[165%] font-normal ${selected ? 'bg-brand-base text-text-on-brand' : 'bg-surface-muted text-text-body'}`}
      onClick={onClick}
    >
      {text}
    </button>
  )
}
