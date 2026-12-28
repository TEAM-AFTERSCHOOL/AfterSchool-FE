import { useState } from 'react'
import type { PeriodStatus } from '../../../shared/types/PeriodStatus'
import { applyButtonOf } from './applyButton'
import type { Course } from './course'

/** 요일·학년 칩에서 아무것도 고르지 않은 상태입니다. */
const ALL = '전체'

/** 신청하기 또는 대기 신청하기를 지금 누를 수 있는 강좌입니다. */
const isOpenToApply = (course: Course, takenDays: Set<string>, period: PeriodStatus) =>
  (course.state === 'AVAILABLE' || course.state === 'FULL') &&
  !applyButtonOf(period, course.day, course.state, takenDays).disabled

/**
 * 요일·학년 칩과 '신청 가능한 강좌만 보기' 로 강좌를 거릅니다.
 * 칩에 적힌 값과 똑같은 강좌만 남기므로, '월' 은 '월·수' 강좌를 포함하지 않습니다.
 *
 * 신청 가능은 지금 버튼을 누를 수 있는 강좌입니다. 정원이 찬 FULL 도 대기 신청은 되므로 남고,
 * 같은 요일이 이미 찬 강좌와 이미 신청·대기한 강좌는 빠집니다.
 */
export const useCourseFilter = (
  courses: Course[],
  takenDays: Set<string>,
  period: PeriodStatus,
) => {
  const [day, setDay] = useState(ALL)
  const [grade, setGrade] = useState(ALL)
  const [availableOnly, setAvailableOnly] = useState(false)

  const filtered = courses.filter(
    (course) =>
      (day === ALL || course.day === day) &&
      (grade === ALL || course.grade === grade) &&
      (!availableOnly || isOpenToApply(course, takenDays, period)),
  )

  return {
    day,
    grade,
    availableOnly,
    setDay,
    setGrade,
    setAvailableOnly,
    filtered,
  }
}
