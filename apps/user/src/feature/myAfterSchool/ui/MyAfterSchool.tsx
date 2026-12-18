import { Block } from '@afterschool/ui'
import { TotalFee } from './TotalFee'

export const MyAfterSchool = () => {
  return (
    <section className="rounded-[16px] bg-surface-muted py-[32px] px-[64px] gap-[24px]">
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] leading-[140%] font-bold tracking-[-0.2px] text-text-strong">
          내 방과후 신청 현황
        </h2>
        <p className="text-[14px] leading-[160%] text-text-sub">
          요일별 최대 1개 강좌 (월·수 강좌시 1개) 까지 신청 가능합니다.
        </p>
      </div>

      <div className="mt-[16px] flex items-stretch gap-[16px]">
        <div className="flex flex-1 gap-[24px]">
          <Block
            label="월요일 강좌"
            text="파이썬으로 만드는 게임"
            subText="강세아 선생님"
            badge={{ text: '신청 완료', backgroundColor: 'bg-brand-base' }}
          />

          <Block
            label="수요일 강좌"
            info="아래 강좌 목록에서 수강할 강좌를 신청해주세요."
            badge={{
              text: '미신청',
              backgroundColor: 'bg-brand-soft',
              fontColor: '#000',
              borderColor: 'border-brand-base',
            }}
          />
        </div>

        <TotalFee label="총 예상 수강료" amount={120000} />
      </div>
    </section>
  )
}
