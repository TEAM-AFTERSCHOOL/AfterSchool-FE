import { Layout, Modal } from '@afterschool/ui'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { useController, useForm } from 'react-hook-form'
import { Navigate, useBlocker, useNavigate, useParams } from 'react-router'
import { MOCK_MY_COURSES } from '../feature/myCourses/model/mockMyCourses'
import { MOCK_SURVEYS, surveyOf } from '../feature/survey/model/mockSurveys'
import { MOCK_QUESTIONS } from '../feature/survey/model/mockQuestions'
import { isAnswered, type Answer } from '../feature/survey/model/question'
import { createSurveyFormSchema } from '../feature/survey/model/surveyFormSchema'
import useSurveyNoticeStore from '../feature/survey/model/surveyNotice'
import { SurveyForm } from '../feature/survey/ui/SurveyForm'
import { SurveyIntro } from '../feature/survey/ui/SurveyIntro'
import { STUDENT } from '../shared/model/mockStudent'
import { ROUTES } from '../shared/router/routes'

const surveyResolver = zodResolver(createSurveyFormSchema(MOCK_QUESTIONS))

export const SurveyPage = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [confirmation, setConfirmation] = useState<'submit' | null>(null)
  const submittingRef = useRef(false)
  const {
    control,
    getValues,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    defaultValues: { answers: {} },
    mode: 'onChange',
    resolver: surveyResolver,
  })
  const { field: answersField } = useController({ control, name: 'answers' })
  const markNoticeSeen = useSurveyNoticeStore((state) => state.markSeen)
  const course = MOCK_MY_COURSES.find((item) => item.id === Number(courseId))
  const survey = course ? surveyOf(MOCK_SURVEYS, course.id) : undefined
  const found = Boolean(course && survey)
  const hasAnswers = Object.values(answersField.value).some(isAnswered)
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      found &&
      hasAnswers &&
      !submittingRef.current &&
      (currentLocation.pathname !== nextLocation.pathname ||
        currentLocation.search !== nextLocation.search ||
        currentLocation.hash !== nextLocation.hash),
  )

  // 설문 화면까지 왔으면 설문 기간인 걸 아니까, 메인으로 돌아가도 안내를 띄우지 않습니다.
  useEffect(() => {
    if (found) markNoticeSeen()
  }, [found, markNoticeSeen])

  // 없는 강좌거나 설문이 없는 강좌면 머무를 이유가 없습니다.
  if (!course || !survey) return <Navigate to={ROUTES.main} replace />

  const updateAnswer = (id: number, update: (before: Answer | undefined) => Answer) => {
    const answers = getValues('answers')
    answersField.onChange({ ...answers, [id]: update(answers[id]) })
  }

  const requestLeave = () => navigate(ROUTES.main)

  const submitSurvey = () => {
    submittingRef.current = true
    navigate(ROUTES.main)
  }

  const closeConfirmation = () => setConfirmation(null)

  return (
    <Layout header={{ ...STUDENT, onLogoClick: requestLeave }}>
      {/* 헤더(64px + 아래 선 1px)를 뺀 만큼은 회색으로 채웁니다. */}
      <div className="bg-surface-muted min-h-[calc(100vh-65px)] pb-[64px]">
        <div className="mx-auto w-[80%] max-w-[1200px] pt-[64px]">
          <SurveyIntro course={course} survey={survey} onBack={requestLeave} />
          <SurveyForm
            questions={MOCK_QUESTIONS}
            answers={answersField.value}
            canSubmit={isValid}
            onAnswer={updateAnswer}
            onCancel={requestLeave}
            onSubmit={handleSubmit(() => setConfirmation('submit'))}
          />
        </div>
      </div>
      <Modal
        open={blocker.state === 'blocked'}
        title="설문 작성을 그만둘까요?"
        description="지금 나가면 작성하던 내용이 저장되지 않고 사라져요."
        cancelText="계속 작성하기"
        confirmText="나가기"
        tone="danger"
        onClose={() => blocker.reset?.()}
        onConfirm={() => blocker.proceed?.()}
      />
      <Modal
        open={confirmation === 'submit'}
        title="설문 작성을 완료할까요?"
        description="설문 제출 이후에는 수정할 수 없으며, 조회만 가능해요."
        cancelText="취소"
        confirmText="작성 완료"
        tone="brand"
        onClose={closeConfirmation}
        // 제출 API 연결 전에는 확인 후 메인으로 이동합니다.
        onConfirm={() => handleSubmit(submitSurvey, closeConfirmation)()}
      />
    </Layout>
  )
}
