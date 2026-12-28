/** 수업이 끝난 뒤 강좌마다 한 번씩 받는 만족도 설문입니다. */
export interface Survey {
  /** 어느 강좌의 설문인지 가리킵니다. */
  courseId: number
  /** 이미 제출했으면 true 입니다. */
  done: boolean
  choiceCount: number
  essayCount: number
  /** 예상 소요 시간(분) 입니다. */
  minutes: number
  /** 응답을 받기 시작하는 시각입니다. */
  openAt: string
  /** 응답이 닫히는 시각입니다. */
  closeAt: string
}

/** '총 5문항 (객관식 4문항, 주관식 1문항)' 처럼 적습니다. */
export const questionSummary = (survey: Survey) =>
  `총 ${survey.choiceCount + survey.essayCount}문항 (객관식 ${survey.choiceCount}문항, 주관식 ${survey.essayCount}문항)`

/** '2026.11.30 08:00' 처럼 적습니다. */
const stamp = (iso: string) => {
  const at = new Date(iso)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${at.getFullYear()}.${pad(at.getMonth() + 1)}.${pad(at.getDate())} ${pad(at.getHours())}:${pad(at.getMinutes())}`
}

/** 설문 화면 맨 위에 쓰는 응답 기간입니다. */
export const surveyPeriodText = (survey: Survey) =>
  `${stamp(survey.openAt)} ~ ${stamp(survey.closeAt)}`
