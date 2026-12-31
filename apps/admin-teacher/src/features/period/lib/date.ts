import type { PeriodDateTime } from '../model/period.types.ts'

export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export const toPeriodDateTime = (date: Date): PeriodDateTime => ({
  date: dateKey(date),
  hour: String(date.getHours()).padStart(2, '0'),
  minute: String(date.getMinutes()).padStart(2, '0'),
})

export const isPastDateTime = (value: PeriodDateTime, now = new Date()) => {
  if (!value.date) return false
  const today = dateKey(now)
  if (value.date !== today) return value.date < today
  if (!value.hour) return false

  const minute = value.minute || '59'
  return new Date(`${value.date}T${value.hour}:${minute}`).getTime() < now.getTime()
}
