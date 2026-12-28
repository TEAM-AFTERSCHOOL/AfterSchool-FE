import { Badge, Button } from '@afterschool/ui'
import type { PeriodStatus } from '../../../shared/types/PeriodStatus'
import { applyButtonOf } from '../model/applyButton'
import type { ApplyState } from '../model/course'
import { ProgressBar } from './ProgressBar'

// 요일 뱃지 색. 시안에서 뽑은 값이라 colors.ts 에 토큰이 없습니다.
const DAY_BADGE: Record<string, { backgroundColor: string; borderColor: string }> = {
  월: { backgroundColor: 'bg-[#FAF3E8]', borderColor: 'border-[#DFA33A]' },
  수: { backgroundColor: 'bg-[#FDF0F2]', borderColor: 'border-[#E78D9D]' },
  '월·수': { backgroundColor: 'bg-[#EEF2FE]', borderColor: 'border-[#7F96D9]' },
}

interface CourseRowProps {
  name: string
  teacher: string
  day: string
  grade: string
  fee: number
  enrolled: number
  capacity: number
  state: ApplyState
  /** 짝수 번째 줄 배경을 옅게 깝니다. */
  striped?: boolean
  /** 신청 기간 상태입니다. OPEN 이 아니면 신청 버튼을 덮습니다. */
  period?: PeriodStatus
  /** 이미 신청·대기한 강좌가 차지한 요일입니다. */
  takenDays: Set<string>
  onApply: () => void
  /** 강좌명을 누르면 상세 카드를 엽니다. */
  onSelect: () => void
}

export const CourseRow = ({
  name,
  teacher,
  day,
  grade,
  fee,
  enrolled,
  capacity,
  state,
  striped = false,
  period = 'OPEN',
  takenDays,
  onApply,
  onSelect,
}: CourseRowProps) => {
  const waiting = period === 'WAITING'
  // 신청 기간 전에는 정원 마감 같은 상태를 아직 보여주지 않습니다.
  // 대기를 건 강좌는 정원이 찬 강좌라서 마감과 똑같이 흐리게 둡니다.
  const closed = !waiting && (state === 'FULL' || state === 'WAITLISTED')
  const dayBadge = DAY_BADGE[day]
  const button = applyButtonOf(period, day, state, takenDays)
  // 오픈 전에는 아직 아무도 신청하지 않았으므로 0 으로 둡니다. 마감 뒤에는 최종 인원을 그대로 보여줍니다.
  const shownEnrolled = waiting ? 0 : enrolled

  return (
    <div
      className={`border-line-default flex flex-col items-start gap-[10px] self-stretch border-b px-[48px] py-[24px] last:border-b-0 ${striped ? 'bg-surface-subtle' : 'bg-surface-page'}`}
    >
      <div className="flex w-full items-center gap-[1.7094%]">
        <div className="w-[32.7635%]">
          <button
            type="button"
            onClick={onSelect}
            className={`cursor-pointer text-left text-[20px] leading-[140%] font-bold tracking-[-0.2px] hover:underline ${closed ? 'text-gray-400' : 'text-text-strong'}`}
          >
            {name} {/* 강좌 이름. 누르면 상세 카드가 열립니다. */}
          </button>
          <p className="text-text-sub text-[14px] leading-[160%]">{teacher}</p>{' '}
          {/* 강좌 선생님 이름 */}
        </div>

        <div className="flex w-[32.0513%] items-center">
          <div className="flex w-[33.3333%] justify-center">
            <Badge
              text={day}
              backgroundColor={dayBadge.backgroundColor}
              fontColor="text-text-strong"
              borderColor={dayBadge.borderColor}
            />{' '}
            {/* 요일 */}
          </div>
          <div className="flex w-[33.3333%] justify-center">
            <Badge
              text={grade}
              backgroundColor={closed ? 'bg-gray-300' : 'bg-surface-page'}
              fontColor={closed ? 'text-gray-0' : 'text-text-strong'}
              borderColor={closed ? undefined : 'border-gray-300'}
            />{' '}
            {/* 학년  */}
          </div>
          <div
            className={`w-[33.3333%] text-center text-[16px] leading-[140%] ${closed ? 'text-gray-400' : 'text-text-strong'}`}
          >
            {fee === 0 ? '무료' : fee.toLocaleString('ko-KR')}
          </div>
        </div>

        <div className="flex w-[22.7920%] items-center gap-[6px] pr-[1.7094%]">
          <span
            className={`flex w-[80px] justify-center text-[16px] leading-[165%] whitespace-nowrap ${closed ? 'text-gray-400' : 'text-text-strong'}`}
          >
            {shownEnrolled}/{capacity} 명 {/* 인원 */}
          </span>
          <ProgressBar value={shownEnrolled} total={capacity} muted={waiting || closed} />
        </div>

        <div className="flex w-[7.2650%] justify-center whitespace-nowrap">
          <Button
            onClick={onApply}
            text={button.text}
            backgroundColor={button.backgroundColor}
            fontColor={button.fontColor}
            borderColor={button.borderColor}
            bold={button.bold}
            disabled={button.disabled}
          />
        </div>
      </div>
    </div>
  )
}
