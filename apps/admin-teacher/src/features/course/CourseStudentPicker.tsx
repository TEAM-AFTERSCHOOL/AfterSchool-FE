import { useState } from 'react'
import { EmptyState, StudentRow, StudentSearchField, StudentSearchResult } from '../../shared/ui'
import addIcon from './assets/add.svg'
import closeIcon from './assets/close.svg'
import searchIcon from './assets/search.svg'
import type { CourseStudent } from './course.types'

type CourseStudentPickerProps = {
  students: CourseStudent[]
  // 선택 목록은 제출 검증에도 쓰이므로 공통 폼에서 관리한다.
  selected: CourseStudent[]
  capacityLimit: number
  onChange: (update: (current: CourseStudent[]) => CourseStudent[]) => void
}

export const CourseStudentPicker = ({
  students,
  selected,
  capacityLimit,
  onChange,
}: CourseStudentPickerProps) => {
  const [keyword, setKeyword] = useState('')
  const searchTerm = keyword.trim()
  const isAtCapacity = selected.length >= capacityLimit
  const results = students.filter(
    ({ studentNumber, name }) => studentNumber.includes(searchTerm) || name.includes(searchTerm),
  )

  const removeStudent = (student: CourseStudent) => {
    onChange((current) => current.filter((item) => item !== student))
  }

  return (
    <section aria-label="수강생 선택" className="flex flex-col gap-2">
      <div className="flex justify-between">
        <h2 className="text-text-strong leading-[1.3] font-bold">
          선택된 수강생 ({selected.length} / {capacityLimit}명)
        </h2>
        <button
          type="button"
          className="text-text-sub text-sm"
          onClick={() => onChange(() => [])}
        >
          전체 삭제
        </button>
      </div>
      <div className="flex flex-col gap-4">
        <div
          className="relative"
          onBlur={(event) => {
            // 검색 결과로 포커스를 옮길 때는 목록을 유지한다.
            if (!event.currentTarget.contains(event.relatedTarget)) setKeyword('')
          }}
        >
          <StudentSearchField
            aria-label="수강생 이름 또는 학번 검색"
            searchIcon={<img src={searchIcon} alt="" width={20} height={20} />}
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.preventDefault()
              if (event.key === 'Escape') setKeyword('')
            }}
          />
          {searchTerm && (
            <div className="border-line-default bg-surface-page absolute top-[calc(100%+16px)] left-1/2 z-10 max-h-48 w-[calc(100%+20px)] -translate-x-1/2 overflow-y-auto rounded-xl border px-3 py-2 shadow-[0_20px_32px_-8px_#1018282e]">
              {results.length ? (
                results.map((student) => {
                  const isSelected = selected.some(
                    ({ studentNumber }) => studentNumber === student.studentNumber,
                  )
                  return (
                    <StudentSearchResult
                      key={student.studentNumber}
                      {...student}
                      disabled={isAtCapacity || isSelected}
                      addIcon={<img src={addIcon} alt="" width={20} height={20} />}
                      addLabel={isSelected ? '추가됨' : '추가'}
                      onClick={() => onChange((current) => [...current, student])}
                    />
                  )
                })
              ) : (
                <EmptyState message="일치한 검색어가 없습니다." />
              )}
            </div>
          )}
        </div>
        <div className="border-line-default overflow-hidden rounded-2xl border">
          <div className="text-text-strong flex h-12.5 items-center gap-6 bg-gray-200 px-8">
            <span className="w-10.5">학번</span>
            <span>이름</span>
          </div>
          {selected.length ? (
            selected.map((student) => (
              <StudentRow
                key={student.studentNumber}
                {...student}
                className="odd:bg-surface-subtle"
                removeIcon={<img src={closeIcon} alt="" width={20} height={20} />}
                onRemove={() => removeStudent(student)}
              />
            ))
          ) : (
            <EmptyState message="아직 선택된 수강생이 없어요" />
          )}
        </div>
      </div>
    </section>
  )
}
