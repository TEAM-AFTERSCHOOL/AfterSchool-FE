import type { StudentSearchResultProps } from './StudentSearchResult.types'

/** 검색어에 일치한 수강생의 학번과 이름을 표시하는 검색 결과 행입니다. */
export const StudentSearchResult = ({
  studentNumber,
  name,
  addIcon = '+',
  addLabel = '추가',
  className,
  ...props
}: StudentSearchResultProps) => (
  <button
    type="button"
    className={`text-text-strong flex h-[58px] w-full items-center justify-between px-[32px] py-[16px] text-left text-[16px] leading-[165%] ${className ?? ''}`}
    {...props}
  >
    <span className="flex items-start gap-[24px]">
      <span>{studentNumber}</span>
      <span>{name}</span>
    </span>
    <span className="text-text-sub flex items-center gap-[4px]">
      <span aria-hidden="true" className="text-[20px] leading-[20px]">
        {addIcon}
      </span>
      <span>{addLabel}</span>
    </span>
  </button>
)
