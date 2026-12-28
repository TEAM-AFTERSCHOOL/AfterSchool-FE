import type { PeriodStatus } from '../../../shared/types/PeriodStatus'
import type { ApplyState } from './course'

export type ApplyButton = {
  /** 강좌 목록 행에 쓰는 짧은 문구입니다. */
  text: string
  /** 상세 카드에 쓰는 긴 문구입니다. 없으면 text 를 그대로 씁니다. */
  detailText?: string
  backgroundColor: string
  fontColor: string
  borderColor?: string
  bold?: boolean
  /** 누를 수 없는 버튼입니다. */
  disabled?: boolean
}

/** '월·수' 강좌는 두 요일을 모두 차지합니다. */
export const daysOf = (day: string) => day.split('·')

/** 이미 신청했거나 대기를 건 강좌가 차지한 요일입니다. */
export const takenDaysOf = (courses: { day: string; state: ApplyState }[]) =>
  new Set(
    courses
      .filter((course) => course.state === 'APPLIED' || course.state === 'WAITLISTED')
      .flatMap((course) => daysOf(course.day)),
  )

/**
 * 같은 요일에 이미 신청하거나 대기를 건 강좌가 있으면 더 신청할 수 없습니다.
 * 자기 자신은 이미 그 요일을 차지한 쪽이라 막지 않습니다.
 */
export const isDayBlocked = (day: string, state: ApplyState, takenDays: Set<string>) =>
  state !== 'APPLIED' && state !== 'WAITLISTED' && daysOf(day).some((each) => takenDays.has(each))

const DISABLED = {
  backgroundColor: 'bg-button-disabled-bg',
  fontColor: 'text-button-disabled-fg',
  bold: true,
  disabled: true,
} as const

/** 취소 버튼은 둘 다 같은 모양입니다. */
const CANCEL = {
  backgroundColor: 'bg-button-tertiary-bg',
  fontColor: 'text-text-sub',
  borderColor: 'border-gray-300',
  bold: true,
} as const

const DAY_CONFLICT_BUTTON: ApplyButton = { text: '요일 중복', ...DISABLED }

const APPLY_BUTTON: Record<ApplyState, ApplyButton> = {
  AVAILABLE: {
    text: '신청하기',
    backgroundColor: 'bg-button-primary-bg',
    fontColor: 'text-button-primary-fg',
    bold: true,
  },
  FULL: {
    text: '대기 신청',
    detailText: '대기 신청하기',
    backgroundColor: 'bg-button-secondary-bg',
    fontColor: 'text-button-secondary-fg',
    bold: true,
  },
  APPLIED: { text: '신청 취소', ...CANCEL },
  // 대기를 건 뒤에는 목록에서 누를 것이 없습니다. 취소는 상세 카드에서 합니다.
  WAITLISTED: { text: '대기 신청 완료', ...DISABLED },
}

// 신청 기간이 아닐 때는 강좌 상태와 상관없이 이 버튼으로 덮습니다.
export const PERIOD_BUTTON: Partial<Record<PeriodStatus, ApplyButton>> = {
  WAITING: { text: '오픈 예정', ...DISABLED },
  CLOSED: { text: '신청 마감', ...DISABLED },
  SURVEY: { text: '신청 마감', ...DISABLED },
}

/** 강좌 목록은 '월' 처럼 짧게, 상세는 '월요일' 처럼 길게 씁니다. */
export const DAY_LABEL: Record<string, string> = {
  월: '월요일',
  수: '수요일',
  금: '금요일',
  '월·수': '월·수요일',
}

export const applyButtonOf = (
  period: PeriodStatus,
  day: string,
  state: ApplyState,
  takenDays: Set<string>,
): ApplyButton =>
  PERIOD_BUTTON[period] ??
  (isDayBlocked(day, state, takenDays) ? DAY_CONFLICT_BUTTON : APPLY_BUTTON[state])
