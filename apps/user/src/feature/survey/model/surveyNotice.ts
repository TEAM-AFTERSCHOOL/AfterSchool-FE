import { create } from 'zustand'

interface SurveyNoticeState {
  /** 설문 기간 안내를 이미 봤으면 true 입니다. */
  seen: boolean
  markSeen: () => void
}

/**
 * 설문 기간 안내 팝업을 한 번만 띄우려고 둡니다.
 * 설문 화면에 갔다가 메인으로 돌아와도 다시 뜨지 않고, 새로고침하면 처음부터입니다.
 */
const useSurveyNoticeStore = create<SurveyNoticeState>((set) => ({
  seen: false,
  markSeen: () => set({ seen: true }),
}))

export default useSurveyNoticeStore
