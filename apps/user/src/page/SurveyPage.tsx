import { Layout } from '@afterschool/ui'
import { useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { MOCK_MY_COURSES } from '../feature/myCourses/model/mockMyCourses'
import { MOCK_SURVEYS, surveyOf } from '../feature/survey/model/mockSurveys'
import { MOCK_QUESTIONS } from '../feature/survey/model/mockQuestions'
import useSurveyNoticeStore from '../feature/survey/model/surveyNotice'
import { SurveyForm } from '../feature/survey/ui/SurveyForm'
import { SurveyIntro } from '../feature/survey/ui/SurveyIntro'
import { STUDENT } from '../shared/model/mockStudent'
import { ROUTES } from '../shared/router/routes'

export const SurveyPage = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const markNoticeSeen = useSurveyNoticeStore((state) => state.markSeen)
  const course = MOCK_MY_COURSES.find((item) => item.id === Number(courseId))
  const survey = course ? surveyOf(MOCK_SURVEYS, course.id) : undefined
  const found = Boolean(course && survey)

  // 설문 화면까지 왔으면 설문 기간인 걸 아니까, 메인으로 돌아가도 안내를 띄우지 않습니다.
  useEffect(() => {
    if (found) markNoticeSeen()
  }, [found, markNoticeSeen])

  // 없는 강좌거나 설문이 없는 강좌면 머무를 이유가 없습니다.
  if (!course || !survey) return <Navigate to={ROUTES.main} replace />

  return (
    <Layout header={STUDENT}>
      {/* 헤더(64px + 아래 선 1px)를 뺀 만큼은 회색으로 채웁니다. */}
      <div className="bg-surface-muted min-h-[calc(100vh-65px)] pb-[64px]">
        <div className="mx-auto w-[80%] max-w-[1200px] pt-[64px]">
          <SurveyIntro course={course} survey={survey} />
          <SurveyForm
            questions={MOCK_QUESTIONS}
            onCancel={() => navigate(ROUTES.main)}
            // 제출 API 가 아직 없습니다. 붙으면 보내고 나서 메인으로 보내야 합니다.
            onSubmit={() => navigate(ROUTES.main)}
          />
        </div>
      </div>
    </Layout>
  )
}
