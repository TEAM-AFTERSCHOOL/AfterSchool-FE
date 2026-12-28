import type { Survey } from './survey'

export const MOCK_SURVEYS: Survey[] = [
  {
    courseId: 1,
    done: false,
    choiceCount: 3,
    essayCount: 1,
    minutes: 1,
    openAt: '2026-11-30T08:00',
    closeAt: '2026-12-02T21:00',
  },
  {
    courseId: 2,
    done: false,
    choiceCount: 3,
    essayCount: 1,
    minutes: 1,
    openAt: '2026-11-30T08:00',
    closeAt: '2026-12-02T21:00',
  },
]

/** 강좌 번호로 설문을 찾습니다. 설문 기간이 아니면 아무것도 없습니다. */
export const surveyOf = (surveys: Survey[], courseId: number) =>
  surveys.find((survey) => survey.courseId === courseId)
