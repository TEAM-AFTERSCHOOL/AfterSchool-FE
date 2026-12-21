import type { PeriodStatus } from '../../../shared/types/PeriodStatus'
import type { ApplyState } from './course'

export type ApplyButton = {
  text: string
  backgroundColor: string
  fontColor: string
  borderColor?: string
  bold?: boolean
}

export const APPLY_BUTTON: Record<ApplyState, ApplyButton> = {
  AVAILABLE: {
    text: '신청하기',
    backgroundColor: 'bg-button-primary-bg',
    fontColor: 'text-button-primary-fg',
    bold: true,
  },
  FULL: {
    text: '대기 신청',
    backgroundColor: 'bg-button-secondary-bg',
    fontColor: 'text-button-secondary-fg',
    bold: true,
  },
  APPLIED: {
    text: '신청 취소',
    backgroundColor: 'bg-button-tertiary-bg',
    fontColor: 'text-text-sub',
    borderColor: 'border-gray-300',
    bold: true,
  },
  DAY_CONFLICT: {
    text: '요일 중복',
    backgroundColor: 'bg-gray-100',
    fontColor: 'text-button-disabled-fg',
    bold: true,
  },
}

// 신청 기간이 아닐 때는 강좌 상태와 상관없이 이 버튼으로 덮습니다.
export const PERIOD_BUTTON: Partial<Record<PeriodStatus, ApplyButton>> = {
  WAITING: {
    text: '오픈 예정',
    backgroundColor: 'bg-button-disabled-bg',
    fontColor: 'text-button-disabled-fg',
    bold: true,
  },
  CLOSED: {
    text: '신청 마감',
    backgroundColor: 'bg-button-disabled-bg',
    fontColor: 'text-button-disabled-fg',
    bold: true,
  },
}

/** 강좌 목록은 '월' 처럼 짧게, 상세는 '월요일' 처럼 길게 씁니다. */
export const DAY_LABEL: Record<string, string> = {
  월: '월요일',
  수: '수요일',
  '월·수': '월·수요일',
}

export const applyButtonOf = (period: PeriodStatus, state: ApplyState) =>
  PERIOD_BUTTON[period] ?? APPLY_BUTTON[state]
