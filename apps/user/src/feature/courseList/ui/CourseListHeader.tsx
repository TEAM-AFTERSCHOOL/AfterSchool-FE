import { ChipList } from '@afterschool/ui'
import { COURSE_DAY_OPTIONS, COURSE_GRADE_OPTIONS } from '../model/courseFilterOptions'
import { Checkbox } from './Checkbox'

interface CourseListHeaderProps {
  count: number
  day: string
  grade: string
  availableOnly: boolean
  onDayChange: (day: string) => void
  onGradeChange: (grade: string) => void
  onAvailableOnlyChange: (availableOnly: boolean) => void
}

export const CourseListHeader = ({
  count,
  day,
  grade,
  availableOnly,
  onDayChange,
  onGradeChange,
  onAvailableOnlyChange,
}: CourseListHeaderProps) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-[24px]">
        <h2 className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
          개설 강좌 ({count})
        </h2>
        <Checkbox
          label="신청 가능한 강좌만 보기"
          checked={availableOnly}
          onChange={onAvailableOnlyChange}
        />
      </div>

      <div className="flex items-center gap-[32px]">
        <ChipList title="요일" items={COURSE_DAY_OPTIONS} selected={day} onChange={onDayChange} />
        <ChipList
          title="학년"
          items={COURSE_GRADE_OPTIONS}
          selected={grade}
          onChange={onGradeChange}
        />
      </div>
    </div>
  )
}
