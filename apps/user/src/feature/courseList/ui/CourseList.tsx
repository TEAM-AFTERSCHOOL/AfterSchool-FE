import { useState } from 'react'
import { Modal } from '@afterschool/ui'
import usePeriodStore from '../../../shared/store/period'
import type { Course } from '../model/course'
import { takenDaysOf } from '../model/applyButton'
import { MOCK_COURSES } from '../model/mockCourses'
import { useCourseFilter } from '../model/useCourseFilter'
import { CourseDetailCard } from './CourseDetailCard'
import { CourseRow } from './CourseRow'
import { CourseTableHeader } from './CourseTableHeader'
import { CourseListHeader } from './CourseListHeader'

interface CourseListProps {
  courses?: Course[]
}

export const CourseList = ({ courses = MOCK_COURSES }: CourseListProps) => {
  // 신청 기간이 아니면 인원과 버튼을 오픈 예정 · 신청 마감으로 덮습니다.
  const period = usePeriodStore((state) => state.status)
  // 요일 중복은 거르기 전 전체 목록에서 봐야 해서 filtered 가 아니라 courses 로 셉니다.
  const takenDays = takenDaysOf(courses)
  const { day, grade, availableOnly, setDay, setGrade, setAvailableOnly, filtered } =
    useCourseFilter(courses, takenDays, period)
  // 신청 취소를 누른 강좌입니다. null 이면 모달이 닫혀 있습니다.
  const [cancelTarget, setCancelTarget] = useState<Course | null>(null)
  // 강좌명을 눌러 상세를 보고 있는 강좌입니다.
  const [detailTarget, setDetailTarget] = useState<Course | null>(null)

  return (
    <div className="flex flex-col gap-[24px]">
      <CourseListHeader
        count={filtered.length}
        day={day}
        grade={grade}
        availableOnly={availableOnly}
        onDayChange={setDay}
        onGradeChange={setGrade}
        onAvailableOnlyChange={setAvailableOnly}
      />
      <div className="border-line-default overflow-hidden rounded-[16px] border-x border-b">
        <CourseTableHeader />

        {/* 강좌가 없을 때만 400px 를 차지하고, 있으면 강좌 높이만큼만 감쌉니다. */}
        <div
          className={`bg-surface-page flex flex-col ${filtered.length === 0 ? 'min-h-[400px]' : ''}`}
        >
          {filtered.length === 0 ? (
            <p className="text-text-disabled m-auto text-[16px] leading-[165%] font-normal">
              현재 신청 가능한 강좌가 없어요.
            </p>
          ) : (
            filtered.map((course, index) => (
              <CourseRow
                key={course.id}
                name={course.name}
                teacher={course.teacher}
                day={course.day}
                grade={course.grade}
                fee={course.fee}
                enrolled={course.enrolled}
                capacity={course.capacity}
                state={course.state}
                striped={index % 2 === 1}
                period={period}
                takenDays={takenDays}
                onApply={() => {
                  // 신청 기간 중에, 이미 신청·대기한 강좌의 취소 확인만 띄웁니다.
                  if (
                    period === 'OPEN' &&
                    (course.state === 'APPLIED' || course.state === 'WAITLISTED')
                  )
                    setCancelTarget(course)
                }}
                onSelect={() => setDetailTarget(course)}
              />
            ))
          )}
        </div>
      </div>

      <CourseDetailCard
        course={detailTarget}
        period={period}
        takenDays={takenDays}
        onApply={() => {
          // 상세에서도 취소만 확인 모달로 이어집니다.
          if (
            period === 'OPEN' &&
            (detailTarget?.state === 'APPLIED' || detailTarget?.state === 'WAITLISTED')
          )
            setCancelTarget(detailTarget)
          setDetailTarget(null)
        }}
        onClose={() => setDetailTarget(null)}
      />

      <Modal
        open={cancelTarget !== null}
        title={
          cancelTarget?.state === 'WAITLISTED'
            ? '대기 신청을 취소할까요?'
            : '수강 신청을 취소할까요?'
        }
        description={
          '취소하면 신청 내역이 바로 해제되며,\n정원이 마감되면 다시 신청하기 어려울 수 있어요.'
        }
        confirmText={cancelTarget?.state === 'WAITLISTED' ? '대기 취소' : '신청 취소'}
        cancelText="닫기"
        tone="danger"
        // 실제 취소는 아직 붙이지 않았습니다. 지금은 모달만 닫습니다.
        onConfirm={() => setCancelTarget(null)}
        onClose={() => setCancelTarget(null)}
      />
    </div>
  )
}
