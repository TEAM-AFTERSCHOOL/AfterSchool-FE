import { create } from 'zustand'
import type { PeriodStatus } from '../types/PeriodStatus'

interface PeriodState {
  status: PeriodStatus
  setStatus: (status: PeriodStatus) => void
}

/**
 * 수강 신청 기간 상태입니다. 모든 페이지의 예외 처리가 이 값을 봅니다.
 *
 * API 가 붙으면 상태 대신 신청 시작·종료 시각을 담고 status 는 계산해야 합니다.
 * 지금처럼 상태를 박아두면 신청 시작 시각이 지나도 값이 바뀌지 않습니다.
 */
const usePeriodStore = create<PeriodState>((set) => ({
  status: 'OPEN',
  setStatus: (status) => set({ status }),
}))

export default usePeriodStore
