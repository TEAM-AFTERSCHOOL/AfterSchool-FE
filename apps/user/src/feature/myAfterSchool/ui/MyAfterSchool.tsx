import { Block } from '@afterschool/ui'
import usePeriodStore from '../../../shared/store/period'
import { TotalFee } from './TotalFee'

const OPEN_SOON_BADGE = {
  text: '오픈 예정',
  backgroundColor: 'bg-surface-muted',
  fontColor: 'text-text-sub',
  borderColor: 'border-line-strong',
}

const OPEN_SOON_INFO = '신청 기간이 시작되면 이곳에서 내역을 확인할 수 있어요.'

// 마감 뒤에는 신청하지 않은 요일을 더 이상 채울 수 없습니다.
const CLOSED_INFO = '신청 기간이 끝나 이 요일은 신청하지 않은 것으로 마감됐어요.'

export const MyAfterSchool = () => {
  const period = usePeriodStore((state) => state.status)
  // 신청 기간 전이면 내역 대신 오픈 예정으로 보여줍니다.
  const waiting = period === 'WAITING'

  return (
    <section className="bg-surface-muted mt-[64px] gap-[24px] rounded-[16px] px-[64px] py-[32px]">
      <div className="flex items-center justify-between">
        <h2 className="text-text-strong text-[20px] leading-[140%] font-bold tracking-[-0.2px]">
          내 방과후 신청 현황
        </h2>
        <p className="text-text-sub text-[14px] leading-[160%]">
          요일별 최대 1개 강좌 (월·수 강좌시 1개) 까지 신청 가능합니다.
        </p>
      </div>

      <div className="mt-[16px] flex items-stretch gap-[16px]">
        <div className="flex flex-1 gap-[24px] *:flex-1">
          {waiting ? (
            <>
              <Block label="월요일 강좌" info={OPEN_SOON_INFO} badge={OPEN_SOON_BADGE} />
              <Block label="수요일 강좌" info={OPEN_SOON_INFO} badge={OPEN_SOON_BADGE} />
            </>
          ) : (
            <>
              <Block
                label="월요일 강좌"
                text="파이썬으로 만드는 게임"
                subText="강세아 선생님"
                badge={{ text: '신청 완료', backgroundColor: 'bg-brand-base' }}
              />

              <Block
                label="수요일 강좌"
                info={
                  period === 'CLOSED'
                    ? CLOSED_INFO
                    : '아래 강좌 목록에서 수강할 강좌를 신청해주세요.'
                }
                badge={
                  period === 'CLOSED'
                    ? {
                        text: '미신청',
                        backgroundColor: 'bg-surface-muted',
                        fontColor: 'text-text-sub',
                        borderColor: 'border-line-strong',
                      }
                    : {
                        text: '미신청',
                        backgroundColor: 'bg-brand-soft',
                        fontColor: 'text-black',
                        borderColor: 'border-brand-base',
                      }
                }
              />
            </>
          )}
        </div>

        <TotalFee label="총 예상 수강료" amount={waiting ? 0 : 120000} muted={waiting} />
      </div>
    </section>
  )
}
