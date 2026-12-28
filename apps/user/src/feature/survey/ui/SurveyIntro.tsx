import { Link } from 'react-router'
import { SEMESTER } from '../../../shared/model/mockStudent'
import { ROUTES } from '../../../shared/router/routes'
import { DAY_LABEL } from '../../courseList/model/applyButton'
import type { Course } from '../../courseList/model/course'
import { surveyPeriodText, type Survey } from '../model/survey'

/** 남색 띠 위에 올라가는 작은 알약입니다. 띠 안에서만 쓰여서 여기 둡니다. */
const Pill = ({ text }: { text: string }) => (
  <span className="text-text-on-brand rounded-full bg-white/25 px-[16px] py-[8px] text-[12px] leading-[140%]">
    {text}
  </span>
)

interface SurveyIntroProps {
  course: Course
  survey: Survey
}

/** 설문 화면 맨 위, 돌아가는 길과 어떤 강좌의 설문인지 알려주는 카드입니다. */
export const SurveyIntro = ({ course, survey }: SurveyIntroProps) => (
  <>
    <div className="mb-[16px] flex items-center justify-between gap-[24px]">
      <Link
        to={ROUTES.main}
        className="text-text-strong hover:text-text-body flex items-center gap-[8px] text-[16px] leading-[165%]"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path
            d="M10 3.5L5.5 8L10 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>메인화면으로 돌아가기</span>
      </Link>
      <span className="text-text-body text-[16px] leading-[165%]">
        {SEMESTER} 방과후 만족도 조사
      </span>
    </div>

    <section className="bg-surface-page overflow-hidden rounded-[16px]">
      <div className="bg-brand-base flex items-center justify-between px-[48px] py-[16px]">
        <div className="flex items-center gap-[8px]">
          <Pill text={course.teacher} />
          <Pill text={course.grade} />
          <Pill text={DAY_LABEL[course.day] ?? course.day} />
        </div>
        <span className="text-text-on-brand shrink-0 text-[16px] leading-[165%] font-normal">
          {surveyPeriodText(survey)}
        </span>
      </div>

      <div className="flex flex-col gap-[16px] p-[48px]">
        <h1 className="text-text-strong text-[32px] leading-[135%] font-bold tracking-[-0.32px]">
          {SEMESTER} [{course.name}] 만족도 설문
        </h1>
        <p className="bg-surface-muted text-text-body rounded-[12px] p-[24px] text-[16px] leading-[165%]">
          수강한 강좌에 대한 솔직한 의견을 남겨주세요. 응답 내용은 익명으로 수집되며 다음 학기 강좌
          개설에 반영되어요.
        </p>
      </div>
    </section>
  </>
)
