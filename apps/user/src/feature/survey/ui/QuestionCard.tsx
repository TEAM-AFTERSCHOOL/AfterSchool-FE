import { pickedOf, toggleChoice, type Answer, type SurveyQuestion } from '../model/question'
import { ChoiceAnswer } from './ChoiceAnswer'
import { ScaleAnswer } from './ScaleAnswer'
import { TextAnswer } from './TextAnswer'

interface QuestionCardProps {
  question: SurveyQuestion
  /** 화면에 보이는 번호입니다. 1 부터 셉니다. */
  number: number
  answer?: Answer
  /** 한 번에 여러 보기를 눌러도 앞 답이 날아가지 않게 바로 전 답을 받아 새 답을 만듭니다. */
  onAnswer: (update: (before: Answer | undefined) => Answer) => void
}

export const QuestionCard = ({ question, number, answer, onAnswer }: QuestionCardProps) => (
  <section className="bg-surface-page flex flex-col gap-[32px] rounded-[16px] p-[48px]">
    <div className="flex items-center justify-between gap-[24px]">
      <div className="flex items-center gap-[12px]">
        <span className="bg-brand-base text-text-on-brand flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full text-[16px] leading-[140%] font-bold">
          Q{number}
        </span>
        <h2 className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
          {question.required ? <span className="text-text-sub">(필수) </span> : null}
          {question.title}
        </h2>
      </div>

      {question.type === 'MULTIPLE' ? (
        <span className="text-text-strong shrink-0 text-[14px] leading-[160%]">복수 선택 가능</span>
      ) : null}
    </div>

    {question.type === 'SCALE' ? (
      <ScaleAnswer picked={pickedOf(answer)[0]} onPick={(value) => onAnswer(() => [value])} />
    ) : null}

    {question.type === 'SINGLE' || question.type === 'MULTIPLE' ? (
      <ChoiceAnswer
        choices={question.choices ?? []}
        picked={pickedOf(answer)}
        multiple={question.type === 'MULTIPLE'}
        onToggle={(index) =>
          onAnswer((before) => toggleChoice(question.type === 'MULTIPLE', pickedOf(before), index))
        }
      />
    ) : null}

    {question.type === 'TEXT' ? (
      <TextAnswer
        value={typeof answer === 'string' ? answer : ''}
        placeholder={question.placeholder}
        onChange={(value) => onAnswer(() => value)}
      />
    ) : null}
  </section>
)
