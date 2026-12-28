import { useState } from 'react'
import { canSubmit, type Answer, type Answers, type SurveyQuestion } from '../model/question'
import { QuestionCard } from './QuestionCard'

interface SurveyFormProps {
  questions: SurveyQuestion[]
  onCancel: () => void
  onSubmit: (answers: Answers) => void
}

const BUTTON = 'h-[56px] cursor-pointer rounded-[12px] px-[32px] text-[16px] font-bold'

export const SurveyForm = ({ questions, onCancel, onSubmit }: SurveyFormProps) => {
  const [answers, setAnswers] = useState<Answers>({})
  const ready = canSubmit(questions, answers)

  const answer = (id: number, update: (before: Answer | undefined) => Answer) =>
    setAnswers((before) => ({ ...before, [id]: update(before[id]) }))

  return (
    <>
      <div className="mt-[24px] flex flex-col gap-[24px]">
        {questions.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            number={index + 1}
            answer={answers[question.id]}
            onAnswer={(update) => answer(question.id, update)}
          />
        ))}
      </div>

      <div className="mt-[48px] flex items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className={`bg-button-tertiary-bg text-button-tertiary-fg border-button-tertiary-stroke border ${BUTTON}`}
        >
          취소
        </button>

        {/* 필수 문항을 다 채우기 전에는 눌리지 않습니다. */}
        <button
          type="button"
          disabled={!ready}
          onClick={() => onSubmit(answers)}
          className={`${BUTTON} ${
            ready
              ? 'bg-button-primary-bg text-button-primary-fg'
              : 'bg-button-disabled-bg text-button-disabled-fg cursor-not-allowed'
          }`}
        >
          설문 제출하기
        </button>
      </div>
    </>
  )
}
