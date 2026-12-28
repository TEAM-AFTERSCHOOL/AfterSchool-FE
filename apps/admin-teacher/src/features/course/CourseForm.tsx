import type { FormEvent } from 'react'
import { CourseFormButton, Input, SelectChip } from '../../shared/ui'
import { CourseStudentPicker } from './CourseStudentPicker'
import { useCourseForm } from './useCourseForm'

const days = ['월', '수', '월·수']
const grades = ['1학년', '2학년', '3학년']
const selectionModes = ['선발', '기선발']
const fees = ['무료', '30,000 원']

// 수강생 검색 UI에서 사용하는 임시 데이터.
const students = [
  { studentNumber: '2415', name: '최하은' },
  { studentNumber: '2416', name: '김서연' },
  { studentNumber: '2417', name: '이도윤' },
]

type CourseFormProps = {
  mode?: 'register' | 'edit'
  initialValues?: Parameters<typeof useCourseForm>[0]
  initialSelected?: Parameters<typeof useCourseForm>[1]
}

export const CourseForm = ({
  mode = 'register',
  initialValues,
  initialSelected,
}: CourseFormProps) => {
  const isEditing = mode === 'edit'
  const title = isEditing ? '강좌 수정' : '강좌 등록'
  const {
    values,
    setField,
    toggleGrade,
    selected,
    setSelected,
    capacityLimit,
    showStudents,
    canSubmit,
    reset,
  } = useCourseForm(initialValues, initialSelected)

  const formSpacing = showStudents
    ? 'pb-29'
    : 'min-h-[min(1016px,calc(100svh-64px))] pb-16 lg:pb-38'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // 등록·수정 API를 연결하기 전까지 브라우저의 기본 폼 제출을 막는다.
    event.preventDefault()
  }

  return (
    <form
      className={`mx-auto flex w-full max-w-183 flex-col gap-12 px-4 pt-16 ${formSpacing}`}
      onReset={reset}
      onSubmit={handleSubmit}
    >
      <div className="text-center">
        <h1 className="text-text-strong text-[32px] leading-[1.35] font-bold">{title}</h1>
        <p className="text-text-sub mt-0.75 text-base leading-[1.65]">
          {isEditing ? '방과후 강좌 정보를 수정해요.' : '새 방과후 강좌를 등록해요.'}
        </p>
      </div>

      <div className="flex flex-col gap-13.25">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input
              label="강좌명"
              placeholder="이름을 입력해 주세요"
              value={values.courseName}
              onChange={(event) => setField('courseName', event.target.value)}
              showHelper={false}
              required
            />
          </div>
          <CourseOptions
            label="강좌 요일"
            options={days}
            selectedValues={[values.day]}
            onSelect={(value) => setField('day', value)}
          />
          <CourseOptions
            label="수강 대상 학년 (복수 선택 가능)"
            options={grades}
            selectedValues={values.selectedGrades}
            onSelect={toggleGrade}
          />
          <Input
            label="교재"
            placeholder="예: 점프 투 파이썬 - 한빛미디어 / 교재없음"
            value={values.textbook}
            onChange={(event) => setField('textbook', event.target.value)}
            showHelper={false}
            required
          />
          <Input
            label="최대 정원"
            placeholder="예: 16"
            inputMode="numeric"
            value={values.capacity}
            onChange={(event) => setField('capacity', event.target.value)}
            showHelper={false}
            required
          />
          <CourseOptions
            label="선발 여부"
            options={selectionModes}
            selectedValues={[values.selectionMode]}
            onSelect={(value) => setField('selectionMode', value)}
          />
          <CourseOptions
            label="수강비"
            options={fees}
            selectedValues={[values.fee]}
            onSelect={(value) => setField('fee', value)}
          />
          {isEditing && (
            <div className="sm:col-span-2">
              <Input
                label="교실"
                placeholder="예: 세미나 3-2"
                value={values.classroom}
                onChange={(event) => setField('classroom', event.target.value)}
                showHelper={false}
              />
            </div>
          )}
        </div>

        {showStudents && (
          <CourseStudentPicker
            students={students}
            selected={selected}
            capacityLimit={capacityLimit}
            onChange={setSelected}
          />
        )}
      </div>

      <div className="mt-auto flex justify-between">
        <CourseFormButton type="reset" variant="tertiary" label="취소" />
        <CourseFormButton type="submit" label={title} disabled={!canSubmit} />
      </div>
    </form>
  )
}

type CourseOptionsProps = {
  label: string
  options: string[]
  selectedValues: string[]
  onSelect: (value: string) => void
}

const CourseOptions = ({ label, options, selectedValues, onSelect }: CourseOptionsProps) => {
  return (
    <fieldset className="min-w-0">
      <legend className="text-text-strong mb-2 leading-[1.3] font-bold">{label}</legend>
      <div className="flex gap-2">
        {options.map((value) => (
          <SelectChip
            key={value}
            className="min-w-0 flex-1 px-1"
            selected={selectedValues.includes(value)}
            onClick={() => onSelect(value)}
          >
            {value}
          </SelectChip>
        ))}
      </div>
    </fieldset>
  )
}
