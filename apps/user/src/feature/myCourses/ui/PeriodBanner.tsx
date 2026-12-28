// 형광펜 띠 색. 시안에서 뽑은 값이라 colors.ts 에 토큰이 없습니다.
const HIGHLIGHT = 'bg-[linear-gradient(to_top,#BCC8F3_12px,transparent_12px)]'

interface PeriodBannerProps {
  /** '2026학년도 2학기' 처럼 넘겨주세요. */
  semester: string
  /** 강조 앞에 그냥 붙는 말입니다. '현재', '모든 강좌의' 처럼요. */
  prefix?: string
  /** 형광펜을 칠할 문장입니다. */
  highlight: string
  /** 강조 문장 뒤에 이어 붙는 문장입니다. */
  description: string
  /** 오른쪽 흰 칸에 들어가는 요약입니다. */
  summary: string
}

/** 신청이 끝난 뒤(마감·설문) 페이지 맨 위에 띄우는 안내입니다. */
export const PeriodBanner = ({
  semester,
  prefix,
  highlight,
  description,
  summary,
}: PeriodBannerProps) => {
  return (
    <section className="bg-surface-muted mt-[64px] flex items-center justify-between gap-[24px] rounded-[16px] px-[64px] py-[32px]">
      <div className="flex flex-col gap-[8px]">
        <span className="text-text-sub text-[16px] leading-[160%]">{semester}</span>
        <p className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.2px]">
          {/* 지금 무엇이 진행 중인지만 글자 아래에 띠를 깔아 강조합니다. */}
          {prefix ? `${prefix} ` : null}
          <mark className={`text-text-strong bg-transparent ${HIGHLIGHT}`}>{highlight}</mark>{' '}
          {description}
        </p>
      </div>

      <div className="bg-surface-page text-text-strong shrink-0 rounded-[12px] px-[48px] py-[18px] text-[20px] leading-[140%] font-bold">
        {summary}
      </div>
    </section>
  )
}
