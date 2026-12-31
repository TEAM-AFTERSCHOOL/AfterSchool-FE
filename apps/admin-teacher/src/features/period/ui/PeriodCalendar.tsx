import { useRef, useState, type PointerEvent } from 'react'
import { dateKey } from '../lib/date'

interface PeriodCalendarProps {
  month: Date
  startDate: string
  endDate: string
  onMonthChange: (month: Date) => void
  onSelect: (date: string) => void
  onSelectRange?: (startDate: string, endDate: string) => void
  disabled?: boolean
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export const PeriodCalendar = ({
  month,
  startDate,
  endDate,
  onMonthChange,
  onSelect,
  onSelectRange,
  disabled = false,
}: PeriodCalendarProps) => {
  const [preview, setPreview] = useState<{ start: string; end: string } | null>(null)
  const dragRef = useRef<{ pointerId: number; start: string; end: string } | null>(null)
  const visibleStart = preview && !disabled ? [preview.start, preview.end].sort()[0] : startDate
  const visibleEnd = preview && !disabled ? [preview.start, preview.end].sort()[1] : endDate

  const dateAtPointer = (event: PointerEvent<HTMLDivElement>) => {
    const cell = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>('[data-calendar-date]')
    return cell && event.currentTarget.contains(cell) ? cell.dataset.calendarDate : undefined
  }

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const end = dateAtPointer(event)
    dragRef.current = null
    setPreview(null)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    if (disabled || !end) return
    if (drag.start === end) onSelect(end)
    else {
      const [startDate, endDate] = [drag.start, end].sort()
      onSelectRange?.(startDate, endDate)
    }
  }
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const firstWeekday = new Date(year, monthIndex, 1).getDay()
  const today = dateKey(new Date())

  return (
    <section
      aria-label="기간 선택 달력"
      className="border-line-default rounded-[16px] border px-[40px] pt-[32px] pb-[24px]"
    >
      <div className="mb-[28px] flex items-center justify-between">
        <button
          type="button"
          aria-label="이전 달"
          disabled={disabled}
          onClick={() => onMonthChange(new Date(year, monthIndex - 1, 1))}
          className="hover:bg-surface-muted flex size-[32px] cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          ‹
        </button>
        <h2 aria-live="polite" className="text-text-body text-[24px] leading-[140%] font-bold">
          {year}년 {monthIndex + 1}월
        </h2>
        <button
          type="button"
          aria-label="다음 달"
          disabled={disabled}
          onClick={() => onMonthChange(new Date(year, monthIndex + 1, 1))}
          className="hover:bg-surface-muted flex size-[32px] cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          ›
        </button>
      </div>
      <div className="border-line-default grid grid-cols-7 border-b pb-[16px]">
        {WEEKDAYS.map((day, index) => (
          <span
            key={day}
            className={`text-center text-[18px] font-bold ${index === 0 ? 'text-status-error' : index === 6 ? 'text-brand-base' : 'text-black'}`}
          >
            {day}
          </span>
        ))}
      </div>
      <div
        className={`mt-[8px] grid grid-cols-7 select-none ${onSelectRange && !disabled ? 'touch-none' : ''}`}
        onPointerDown={(event) => {
          if (disabled || !onSelectRange || event.button !== 0 || !event.isPrimary) return
          const date = dateAtPointer(event)
          if (!date) return
          event.preventDefault()
          const button = (event.target as HTMLElement).closest('button')
          button?.focus()
          dragRef.current = { pointerId: event.pointerId, start: date, end: date }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current
          if (disabled || !drag || drag.pointerId !== event.pointerId) return
          const date = dateAtPointer(event)
          if (!date || date === drag.end) return
          drag.end = date
          setPreview({ start: drag.start, end: date })
        }}
        onPointerUp={finishDrag}
        onPointerCancel={() => {
          dragRef.current = null
          setPreview(null)
        }}
        onLostPointerCapture={() => {
          dragRef.current = null
          setPreview(null)
        }}
      >
        {Array.from({ length: 42 }, (_, index) => {
          const date = new Date(year, monthIndex, index - firstWeekday + 1)
          const key = dateKey(date)
          const outside = date.getMonth() !== monthIndex
          const selected = key === visibleStart || key === visibleEnd
          const inRange = visibleStart && visibleEnd && key > visibleStart && key < visibleEnd
          const rangeStart =
            visibleStart && visibleEnd && visibleStart < visibleEnd && key === visibleStart
          const rangeEnd =
            visibleStart && visibleEnd && visibleStart < visibleEnd && key === visibleEnd
          const isToday = key === today
          return (
            <div
              key={key}
              data-calendar-date={key}
              className="relative flex h-[72px] items-center justify-center"
            >
              {inRange || rangeStart || rangeEnd ? (
                <span
                  aria-hidden="true"
                  className={`bg-brand-soft pointer-events-none absolute top-1/2 h-[48px] -translate-y-1/2 ${rangeStart ? 'right-0 left-1/2' : rangeEnd ? 'right-1/2 left-0' : 'inset-x-0'}`}
                />
              ) : null}
              <button
                type="button"
                aria-label={`${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`}
                aria-pressed={selected}
                aria-current={isToday ? 'date' : undefined}
                disabled={disabled}
                onClick={(event) => {
                  if (!disabled && (!onSelectRange || event.detail === 0)) onSelect(key)
                }}
                className={`focus-visible:outline-line-focus relative flex size-[48px] cursor-pointer flex-col items-center justify-center rounded-full text-[18px] leading-[140%] focus-visible:outline-2 ${selected ? 'bg-brand-base text-text-on-brand font-bold' : outside ? 'text-text-disabled hover:bg-surface-muted' : index % 7 === 0 ? 'text-status-error hover:bg-surface-muted' : index % 7 === 6 ? 'text-brand-base hover:bg-surface-muted' : 'text-text-body hover:bg-surface-muted'}`}
              >
                <span className={isToday ? 'font-bold' : ''}>{date.getDate()}</span>
                {isToday ? <span className="text-[12px] leading-[140%]">오늘</span> : null}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
