import { ChipList } from '@afterschool/ui'
import { Checkbox } from './Checkbox'
import { useState } from 'react'

interface CourseListHeaderProps {
  count: number
}

export const CourseListHeader = ({ count }: CourseListHeaderProps) => {
  const [onlyAvailable, setOnlyAvailable] = useState(false)

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-[24px]">
        <h2 className="text-[24px] leading-[140%] font-bold tracking-[-0.24px] text-text-strong">
          개설 강좌 ({count})
        </h2>
        <Checkbox
          label="신청 가능한 강좌만 보기"
          checked={onlyAvailable}
          onChange={setOnlyAvailable}
        />
      </div>

      <div className="flex items-center gap-[32px]">
        <ChipList title="요일" items={['전체', '월', '수', '월·수']} />
        <ChipList title="학년" items={['전체', '2학년', '1·2 학년']} />
      </div>
    </div>
  )
}
