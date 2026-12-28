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
    className={`text-text-strong flex h-14.5 items-center justify-between px-8 py-4 text-base leading-[165%] ${className ?? ''}`}
  >
    <div className="flex items-start gap-6">
      <span className="min-w-10.5">{studentNumber}</span>
      <span>{name}</span>
    </div>
    {onRemove ? (
      <button
        type="button"
        aria-label={`${name} 선택 해제`}
        {...props}
        onClick={onRemove}
        className="size-5 shrink-0"
      >
        {removeIcon}
      </button>
    ) : null}
  </div>
)
