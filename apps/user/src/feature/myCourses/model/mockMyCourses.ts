import type { Course } from '../../courseList/model/course'

/**
 * 신청 기간이 끝난 뒤 보여주는 '내 수강 강좌' 입니다.
 * 실제로는 개설 강좌 목록과 다른 API 에서 내려오지만, 담는 내용은 같아 Course 를 그대로 씁니다.
 */
export const MOCK_MY_COURSES: Course[] = [
  {
    id: 1,
    name: '파이썬으로 만드는 게임',
    teacher: '강세아 선생님',
    day: '월',
    grade: '2학년',
    fee: 0,
    textbook: '점프 투 파이썬 (한빛바람이)',
    classroom: '세미나 3-2',
    enrolled: 16,
    capacity: 16,
    state: 'APPLIED',
  },
  {
    id: 2,
    name: '피그마로 배우는 코딩',
    teacher: '강세아 선생님',
    day: '수',
    grade: '1학년',
    fee: 120000,
    textbook: '없음',
    classroom: '멀티미디어실 2-2',
    enrolled: 8,
    capacity: 16,
    state: 'APPLIED',
  },
]
