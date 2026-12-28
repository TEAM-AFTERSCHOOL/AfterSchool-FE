import type { HeaderProps } from '@afterschool/ui'

/** 로그인 API 가 붙으면 내 정보로 갈아끼워야 합니다. */
export const STUDENT: HeaderProps = { role: 'STUDENT', name: '이태연', studentNumber: 2114 }

/** 학기도 서버에서 내려줄 값입니다. */
export const SEMESTER = '2026학년도 2학기'
