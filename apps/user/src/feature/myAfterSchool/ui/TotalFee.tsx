interface TotalFeeProps {
  label: string
  amount: number
}

export const TotalFee = ({ label, amount }: TotalFeeProps) => {
  return (
    <div className="flex h-[142px] w-[226px] flex-col items-start gap-[10px] rounded-[16px] border border-line-strong bg-surface-page p-[24px]">
      <div className="flex flex-[1_0_0] flex-col items-center justify-between self-stretch">
        <span className="text-[16px] leading-[165%] font-normal text-text-body">{label}</span>
        <strong className="text-[24px] leading-[140%] font-bold tracking-[-0.24px] text-text-strong py-[24px] px-[12px]">
          {amount.toLocaleString('ko-KR')} 원
        </strong>
      </div>
    </div>
  )
}
