import type { SelectChipProps } from './SelectChip.types'

/** 요일·시간처럼 여러 선택지 중 하나를 선택하는 둥근 선택 칩입니다. */
export const SelectChip = ({
  children,
  selected = false,
  width,
  className,
  ...props
}: SelectChipProps) => (
  <button
    type="button"
    aria-pressed={selected}
    style={{ width }}
    className={`inline-flex h-8.5 items-center justify-center rounded-full px-4 py-1 text-base leading-[165%] transition-colors ${selected ? 'bg-brand-base text-text-on-brand' : 'bg-surface-muted text-text-body hover:bg-brand-soft'} ${className ?? ''}`}
    {...props}
  >
    {children}
  </button>
)
