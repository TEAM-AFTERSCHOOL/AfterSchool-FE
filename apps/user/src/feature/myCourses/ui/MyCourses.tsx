import { useState } from 'react'
import usePeriodStore from '../../../shared/store/period'
import type { Course } from '../../courseList/model/course'
import { CourseDetailCard } from '../../courseList/ui/CourseDetailCard'
import { surveyOf } from '../../survey/model/mockSurveys'
import type { Survey } from '../../survey/model/survey'
import { MOCK_MY_COURSES } from '../model/mockMyCourses'
import { MyCourseCard } from './MyCourseCard'

interface MyCoursesProps {
  courses?: Course[]
  /** 설문 기간일 때만 넘깁니다. */
  surveys?: Survey[]
  onSurvey?: (course: Course) => void
}

// 마감 뒤에는 더 신청할 수 없어서 요일이 찼는지 따질 일이 없습니다.
const NO_TAKEN_DAYS = new Set<string>()

export const MyCourses = ({ courses = MOCK_MY_COURSES, surveys, onSurvey }: MyCoursesProps) => {
  const period = usePeriodStore((state) => state.status)
  // 강좌 상세 확인하기를 누른 강좌입니다. null 이면 카드가 닫혀 있습니다.
  const [detailTarget, setDetailTarget] = useState<Course | null>(null)

  return (
    <section className="flex flex-col gap-[24px]">
      <h2 className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
        내 수강 강좌 ({courses.length})
      </h2>

      {courses.length === 0 ? (
        <p className="text-text-disabled py-[80px] text-center text-[16px] leading-[165%]">
          수강 중인 강좌가 없어요.
        </p>
      ) : (
        <div className="flex items-stretch gap-[24px]">
          {courses.map((course) => (
            <MyCourseCard
              key={course.id}
              course={course}
              survey={surveys ? surveyOf(surveys, course.id) : undefined}
              onDetail={() => setDetailTarget(course)}
              onSurvey={() => onSurvey?.(course)}
            />
          ))}
        </div>
      )}

      <CourseDetailCard
        course={detailTarget}
        period={period}
        takenDays={NO_TAKEN_DAYS}
        // 마감 뒤 상세에는 닫기뿐이라 여기로 들어올 일이 없습니다.
        onApply={() => setDetailTarget(null)}
        onClose={() => setDetailTarget(null)}
      />
    </section>
  )
}
