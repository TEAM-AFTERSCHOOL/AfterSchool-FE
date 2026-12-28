import { useState } from 'react'
import type { CourseStudent } from './course.types'

const initialValues = {
  courseName: '',
  day: '',
  selectedGrades: [] as string[],
  textbook: '',
  capacity: '',
  selectionMode: '',
  fee: '',
  classroom: '',
}

type CourseFormInitialValues = Partial<typeof initialValues>

export const useCourseForm = (
  initialFormValues: CourseFormInitialValues = {},
  initialSelected: CourseStudent[] = [],
) => {
  const initialState = { ...initialValues, ...initialFormValues }
  const [values, setValues] = useState(initialState)
  const [selected, setSelected] = useState<CourseStudent[]>(initialSelected)
  const { courseName, day, selectedGrades, textbook, capacity, selectionMode, fee } = values
  const capacityLimit = Number(capacity)
  const validCapacity =
    /^[0-9]+$/.test(capacity) && Number.isSafeInteger(capacityLimit) && capacityLimit > 0
  const detailsComplete = Boolean(
    courseName.trim() &&
    day &&
    selectedGrades.length > 0 &&
    textbook.trim() &&
    validCapacity &&
    selectionMode &&
    fee,
  )
  const isPreselected = selectionMode === '기선발'
  // 기본 정보가 완성된 기선발 강좌에서만 수강생을 선택할 수 있다.
  const showStudents = detailsComplete && isPreselected
  // 기선발 강좌는 정원 안에서 한 명 이상 선택해야 제출할 수 있다.
  const hasValidStudentCount = selected.length > 0 && selected.length <= capacityLimit
  const canSubmit = detailsComplete && (!isPreselected || hasValidStudentCount)

  const setField = (
    field: Exclude<keyof typeof initialValues, 'selectedGrades'>,
    value: string,
  ) => {
    const nextValue = field === 'capacity' ? value.replace(/[^0-9]/g, '') : value
    setValues((current) => ({ ...current, [field]: nextValue }))
  }

  const toggleGrade = (grade: string) => {
    setValues((current) => ({
      ...current,
      selectedGrades: current.selectedGrades.includes(grade)
        ? current.selectedGrades.filter((item) => item !== grade)
        : [...current.selectedGrades, grade],
    }))
  }

  const reset = () => {
    setValues(initialState)
    setSelected(initialSelected)
  }

  return {
    values,
    setField,
    toggleGrade,
    selected,
    setSelected,
    capacityLimit,
    showStudents,
    canSubmit,
    reset,
  }
}
