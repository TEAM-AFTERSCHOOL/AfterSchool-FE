/** 화면이 늘어나면 여기에 적고, 링크는 이 값을 씁니다. */
export const ROUTES = {
  main: '/',
  login: '/login',
  /** 강좌 하나의 만족도 설문입니다. 링크를 만들 때는 surveyPath 를 쓰세요. */
  survey: '/survey/:courseId',
} as const

export const surveyPath = (courseId: number) => `/survey/${courseId}`
