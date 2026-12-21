/**
 * 신청 버튼의 상태입니다.
 * 백엔드 상태값이 정해지면 shared/types/CourseStatus 로 옮겨 맞추면 됩니다.
 */
export type ApplyState =
  | 'AVAILABLE' // 신청 가능
  | 'FULL' // 정원 마감, 대기 신청만 가능
  | 'APPLIED' // 이미 신청함
  | 'DAY_CONFLICT' // 같은 요일에 이미 신청한 강좌가 있음

export interface Course {
  id: number
  name: string
  teacher: string
  day: string
  grade: string
  /** 0 이면 무료로 표시합니다. */
  fee: number
  /** 상세에서 보여주는 교재명입니다. 없으면 '-' 로 둡니다. */
  textbook: string
  enrolled: number
  capacity: number
  state: ApplyState
}
