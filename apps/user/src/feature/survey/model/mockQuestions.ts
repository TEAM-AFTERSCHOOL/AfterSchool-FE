import type { SurveyQuestion } from './question'

// 문항 내용은 아직 시안에 적힌 그대로입니다. API 가 붙으면 강좌별로 내려받아야 합니다.
export const MOCK_QUESTIONS: SurveyQuestion[] = [
  {
    id: 1,
    type: 'SCALE',
    title: '강좌의 전반적인 만족도는 어떠셨나요?',
    required: true,
  },
  {
    id: 2,
    type: 'SINGLE',
    title: '강좌의 전반적인 만족도는 어떠셨나요?',
    required: true,
    choices: Array.from({ length: 5 }, () => '선택지 내용을 적습니다.'),
  },
  {
    id: 3,
    type: 'MULTIPLE',
    title: '강좌의 전반적인 만족도는 어떠셨나요?',
    required: false,
    choices: Array.from({ length: 5 }, () => '선택지 내용을 적습니다.'),
  },
  {
    id: 4,
    type: 'TEXT',
    title: '강좌의 전반적인 만족도는 어떠셨나요?',
    required: true,
    placeholder: '내용을 입력해 주세요',
  },
]
