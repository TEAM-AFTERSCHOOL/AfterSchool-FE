import { CourseForm } from './CourseForm'

export const CourseRegistrationPage = () => {
  // 등록 단계에서는 교실을 입력받지 않는다.
  return <CourseForm mode="register" />
}
