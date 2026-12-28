import { create } from 'zustand'
import type { PeriodStatus } from '../types/PeriodStatus'

interface PeriodState {
  status: PeriodStatus
  setStatus: (status: PeriodStatus) => void
}

// api 연동 시 zustand지우고 tanstack-query로 상태 관리: 수강신청 전, 수강신청 기간, 수강신청 끝(방과후 기간), 설문조사 기간(방과후 끝난 후) -> 모두 서버에서 기간을 받아서 클라쪽에서 가공하여 상태를 설정해야함
const usePeriodStore = create<PeriodState>((set) => ({
  status: 'SURVEY', //'OPEN' | 'WAITING' | 'CLOSED' | 'SURVEY'
  setStatus: (status) => set({ status }),
}))

export default usePeriodStore
