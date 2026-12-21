import type { StudentSearchFieldProps } from './StudentSearchField.types'

/** 수강생 이름 또는 학번으로 검색하는 검색 입력창입니다. */
export const StudentSearchField = ({
  searchIcon,
  placeholder = '이름이나 학번으로 검색해주세요',
  className,
  ...props
}: StudentSearchFieldProps) => (
  <label
    className={`bg-surface-muted flex h-[48px] w-full items-center gap-[8px] rounded-full px-[16px] ${className ?? ''}`}
  >
    {searchIcon ? <span className="size-[20px] shrink-0">{searchIcon}</span> : null}
    <input
      {...props}
      type="search"
      placeholder={placeholder}
      className="text-text-body placeholder:text-text-sub min-w-0 flex-1 bg-transparent text-[16px] leading-[165%] outline-none"
    />
  </label>
)
