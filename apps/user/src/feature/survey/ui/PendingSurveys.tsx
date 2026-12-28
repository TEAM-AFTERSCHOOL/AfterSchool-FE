import type { Course } from '../../courseList/model/course'
import { questionSummary, type Survey } from '../model/survey'

interface PendingSurveysProps {
  courses: Course[]
  surveys: Survey[]
  onSelect: (course: Course) => void
}

/** 아직 제출하지 않은 설문만 모아 보여줍니다. 하나도 없으면 섹션을 숨깁니다. */
export const PendingSurveys = ({ courses, surveys, onSelect }: PendingSurveysProps) => {
  const pending = surveys
    .filter((survey) => !survey.done)
    .map((survey) => ({ survey, course: courses.find((course) => course.id === survey.courseId) }))
    .filter((row): row is { survey: Survey; course: Course } => row.course !== undefined)

  if (pending.length === 0) return null

  return (
    <section className="flex flex-col gap-[24px]">
      <h2 className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
        미완료된 설문 ({pending.length})
      </h2>

      <div className="flex flex-col gap-[16px]">
        {pending.map(({ survey, course }) => (
          <button
            key={course.id}
            type="button"
            onClick={() => onSelect(course)}
            className="border-line-default bg-surface-page hover:bg-surface-subtle flex cursor-pointer items-center justify-between gap-[24px] rounded-[16px] border px-[32px] py-[24px] text-left"
          >
            <span className="flex flex-col">
              <span className="text-text-strong text-[20px] leading-[140%] font-bold tracking-[-0.2px]">
                {course.name}
              </span>
              <span className="text-text-sub text-[14px] leading-[160%]">{course.teacher}</span>
            </span>

            <span className="text-text-sub flex shrink-0 items-center gap-[20px] text-[14px] leading-[160%]">
              <span>{questionSummary(survey)}</span>
              <span>약 {survey.minutes}분 소요</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
