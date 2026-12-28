export type QuestionType =
  | 'SCALE' // 1~5 점수
  | 'SINGLE' // 보기 하나만
  | 'MULTIPLE' // 보기 여러 개
  | 'TEXT' // 주관식

export interface SurveyQuestion {
  id: number
  type: QuestionType
  /** 물음입니다. '(필수)' 는 required 로 붙이니 여기 적지 마세요. */
  title: string
  required: boolean
  /** SINGLE·MULTIPLE 일 때만 씁니다. */
  choices?: string[]
  /** TEXT 일 때 빈 칸에 흐리게 보여줍니다. */
  placeholder?: string
}

/** 고른 보기 번호들, 또는 주관식에 적은 글입니다. */
export type Answer = number[] | string

/** 문항 번호로 찾습니다. */
export type Answers = Record<number, Answer | undefined>

/** 고른 보기 번호만 꺼냅니다. 주관식 답이 들어와도 터지지 않습니다. */
export const pickedOf = (answer?: Answer) => (Array.isArray(answer) ? answer : [])

/** 보기를 눌렀을 때 남을 답입니다. 여러 개 고를 수 있으면 토글, 아니면 하나만 남깁니다. */
export const toggleChoice = (multiple: boolean, picked: number[], index: number) => {
  if (!multiple) return [index]
  return picked.includes(index) ? picked.filter((item) => item !== index) : [...picked, index]
}

export const isAnswered = (answer: Answer | undefined) =>
  Array.isArray(answer) ? answer.length > 0 : Boolean(answer?.trim())

/** 필수 문항을 다 채웠을 때만 제출할 수 있습니다. */
export const canSubmit = (questions: SurveyQuestion[], answers: Answers) =>
  questions.every((question) => !question.required || isAnswered(answers[question.id]))
