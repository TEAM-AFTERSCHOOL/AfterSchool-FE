import { CourseForm } from './CourseForm'
import type { CourseStudent } from './course.types'

const demoInitialValues = {
  courseName: '파이썬 프로그래밍',
  day: '월·수',
  selectedGrades: ['1학년', '2학년'],
  textbook: '점프 투 파이썬 - 한빛미디어',
  capacity: '16',
  selectionMode: '기선발',
  fee: '30,000 원',
  classroom: '세미나 3-2',
}

const demoSelectedStudents: CourseStudent[] = [
  { studentNumber: '2415', name: '최하은' },
  { studentNumber: '2416', name: '김서연' },
]

export const CourseEditPage = () => {
  // 수정 단계에서 공통 폼의 교실 입력란을 표시한다.
  return (
    <CourseForm
      mode="edit"
      initialValues={demoInitialValues}
      initialSelected={demoSelectedStudents}
    />
  )
}
