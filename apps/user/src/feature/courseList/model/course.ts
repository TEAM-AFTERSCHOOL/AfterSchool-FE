/**
 * 신청 버튼의 상태입니다.
 * 백엔드 상태값이 정해지면 shared/types/CourseStatus 로 옮겨 맞추면 됩니다.
 */
export type ApplyState =
  | 'AVAILABLE' // 신청 가능
  | 'FULL' // 정원 마감, 대기 신청만 가능
  | 'APPLIED' // 이미 신청함
  | 'WAITLISTED' // 이미 대기를 걸어둠

// 같은 요일이 이미 찬 '요일 중복' 은 저장하지 않고 목록에서 계산합니다.

export interface Course {
  id: number
  name: string
  teacher: string
  day: string
  grade: string
  /** 0 이면 무료로 표시합니다. */
  fee: number
  /** 상세에서 보여주는 교재명입니다. 없으면 '없음' 으로 둡니다. */
  textbook: string
  /** 수업하는 교실입니다. 마감 뒤 상세에서 수강료 자리에 보여줍니다. */
  classroom: string
  enrolled: number
  capacity: number
  state: ApplyState
}
