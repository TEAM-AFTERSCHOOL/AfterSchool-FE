import type { StudentRowProps } from './StudentRow.types'

/** 선택된 수강생의 학번·이름과 선택 해제 버튼을 표시하는 행입니다. */
export const StudentRow = ({
  studentNumber,
  name,
  removeIcon = '×',
  onRemove,
  className,
  ...props
}: StudentRowProps) => (
  <div
    className={`text-text-strong group flex h-[58px] items-center justify-between px-[32px] py-[16px] text-[16px] leading-[165%] ${className ?? ''}`}
  >
    <div className="flex items-start gap-[24px]">
      <span>{studentNumber}</span>
      <span>{name}</span>
    </div>
    {onRemove ? (
      <button
        type="button"
        aria-label={`${name} 선택 해제`}
        {...props}
        onClick={onRemove}
        className="size-[20px] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
      >
        {removeIcon}
      </button>
    ) : null}
  </div>
)
