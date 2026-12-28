import type { StudentSearchFieldProps } from './StudentSearchField.types'

/** 수강생 이름 또는 학번으로 검색하는 검색 입력창입니다. */
export const StudentSearchField = ({
  searchIcon,
  placeholder = '이름이나 학번으로 검색해주세요',
  className,
  ...props
}: StudentSearchFieldProps) => (
  <label
    className={`bg-surface-muted flex h-12 w-full items-center gap-2 rounded-full px-4 ${className ?? ''}`}
  >
    {searchIcon ? <span className="size-5 shrink-0">{searchIcon}</span> : null}
    <input
      {...props}
      type="search"
      placeholder={placeholder}
      className="text-text-body placeholder:text-text-sub min-w-0 flex-1 bg-transparent text-base leading-[165%]"
    />
  </label>
)
