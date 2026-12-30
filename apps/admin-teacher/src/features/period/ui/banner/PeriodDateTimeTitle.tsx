import type { PeriodDraft } from '../../model/period.types.ts'

interface PeriodDateTimeTitleProps {
  savedPeriod?: PeriodDraft
}

export const PeriodDateTimeTitle = ({ savedPeriod }: PeriodDateTimeTitleProps) => {
  let title = '아직 설정된 기간이 없어요.'

  if (savedPeriod) {
    const { start, end } = savedPeriod
    const startDateTime = `${start.date.replaceAll('-', '.')} ${start.hour}:${start.minute}`
    const endDate = start.date === end.date ? '' : `${end.date.replaceAll('-', '.')} `
    title = `${startDateTime} ~ ${endDate}${end.hour}:${end.minute}`
  }

  return (
    <h1 className="mt-[12px] text-[32px] leading-[135%] font-bold tracking-[-0.32px]">{title}</h1>
  )
}
