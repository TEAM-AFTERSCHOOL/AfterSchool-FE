import { Badge } from '@afterschool/ui'
import { DAY_LABEL } from '../../courseList/model/applyButton'
import type { Course } from '../../courseList/model/course'
import type { Survey } from '../../survey/model/survey'

/** 상세 카드와 달리 라벨이 값 위에 올라갑니다. */
const Field = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-surface-muted flex flex-1 flex-col gap-[4px] rounded-[12px] px-[32px] py-[24px]">
    <span className="text-text-body text-[14px] leading-[160%]">{label}</span>
    <span className="text-text-strong truncate text-[20px] leading-[140%] font-bold tracking-[-0.2px]">
      {value}
    </span>
  </div>
)

interface MyCourseCardProps {
  course: Course
  /** 설문 기간일 때만 넘깁니다. 없으면 수강 중으로만 보여줍니다. */
  survey?: Survey
  onDetail: () => void
  onSurvey?: () => void
}

/** 아래 버튼은 둘 다 같은 모양이라 색만 바꿔 씁니다. */
const BUTTON = 'h-[56px] flex-1 cursor-pointer rounded-[12px] text-[16px] font-bold'

export const MyCourseCard = ({ course, survey, onDetail, onSurvey }: MyCourseCardProps) => {
  // 설문 기간에는 수강 중 대신 설문을 냈는지를 보여줍니다.
  const badge =
    survey && !survey.done
      ? {
          text: '설문 미완료',
          backgroundColor: 'bg-brand-soft',
          fontColor: 'text-text-strong',
          borderColor: 'border-brand-base',
        }
      : {
          text: survey ? '설문 완료' : '수강 중',
          backgroundColor: 'bg-brand-base',
          fontColor: 'text-text-on-brand',
          borderColor: undefined,
        }

  return (
    <div className="border-line-default bg-surface-page flex flex-1 flex-col rounded-[16px] border px-[48px] py-[32px]">
      <div className="flex items-center justify-between gap-[12px]">
        <span className="text-text-body text-[16px] leading-[165%]">
          {DAY_LABEL[course.day] ?? course.day} 강좌
        </span>
        <Badge
          text={badge.text}
          backgroundColor={badge.backgroundColor}
          fontColor={badge.fontColor}
          borderColor={badge.borderColor}
        />
      </div>

      <h3 className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
        {course.name}
      </h3>
      <p className="text-text-sub text-[14px] leading-[160%]">{course.teacher}</p>

      <div className="mt-[24px] flex flex-col gap-[24px]">
        <div className="flex gap-[24px]">
          <Field
            label="수강료"
            value={course.fee === 0 ? '무료' : `${course.fee.toLocaleString('ko-KR')} 원`}
          />
          <Field label="교재" value={course.textbook} />
        </div>
        <div className="flex gap-[24px]">
          <Field label="인원" value={`${course.enrolled}명`} />
          <Field label="대상 학년" value={course.grade} />
        </div>
      </div>

      <div className="mt-[32px] flex items-center gap-[24px]">
        <button
          type="button"
          onClick={onDetail}
          className={`border-line-default bg-surface-page text-text-strong border ${BUTTON}`}
        >
          강좌 상세 확인하기
        </button>

        {survey ? (
          <button
            type="button"
            onClick={onSurvey}
            className={
              survey.done
                ? `bg-button-secondary-bg text-button-secondary-fg ${BUTTON}`
                : `bg-button-primary-bg text-button-primary-fg ${BUTTON}`
            }
          >
            {survey.done ? '제출한 설문 보기' : '만족도 설문 참여하기'}
          </button>
        ) : null}
      </div>
    </div>
  )
}
