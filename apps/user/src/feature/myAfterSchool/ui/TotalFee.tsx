interface TotalFeeProps {
  label: string
  amount: number
  /** 신청 기간 전이면 글자를 흐리게 보여줍니다. */
  muted?: boolean
}

export const TotalFee = ({ label, amount, muted = false }: TotalFeeProps) => {
  return (
    <div className="border-line-strong bg-surface-page flex h-[142px] w-[226px] flex-col items-start gap-[10px] rounded-[16px] border p-[24px]">
      <div className="flex flex-[1_0_0] flex-col items-center justify-between self-stretch">
        <span
          className={`text-[16px] leading-[165%] font-normal ${muted ? 'text-text-disabled' : 'text-text-body'}`}
        >
          {label}
        </span>
        <strong
          className={`px-[12px] py-[24px] text-[24px] leading-[140%] font-bold tracking-[-0.24px] ${muted ? 'text-text-disabled' : 'text-text-strong'}`}
        >
          {amount.toLocaleString('ko-KR')} 원
        </strong>
      </div>
    </div>
  )
}
