import { useState } from 'react'
import type { Course } from './course'

/** 요일·학년 칩에서 아무것도 고르지 않은 상태입니다. */
const ALL = '전체'

/**
 * 요일·학년 칩과 '신청 가능한 강좌만 보기' 로 강좌를 거릅니다.
 * 칩에 적힌 값과 똑같은 강좌만 남기므로, '월' 은 '월·수' 강좌를 포함하지 않습니다.
 *
 * 신청 가능은 AVAILABLE 하나만 봅니다. 정원이 찬 FULL 은 대기 신청만 되므로 빠집니다.
 */
export const useCourseFilter = (courses: Course[]) => {
  const [day, setDay] = useState(ALL)
  const [grade, setGrade] = useState(ALL)
  const [availableOnly, setAvailableOnly] = useState(false)

  const filtered = courses.filter(
    (course) =>
      (day === ALL || course.day === day) &&
      (grade === ALL || course.grade === grade) &&
      (!availableOnly || course.state === 'AVAILABLE'),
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
