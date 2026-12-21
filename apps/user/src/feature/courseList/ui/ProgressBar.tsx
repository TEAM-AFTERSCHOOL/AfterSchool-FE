interface ProgressBarProps {
  value: number
  total: number
  /** 마감된 강좌는 회색으로 보여줍니다. */
  muted?: boolean
}

export const ProgressBar = ({ value, total, muted = false }: ProgressBarProps) => {
  const percent = total > 0 ? Math.min(100, Math.max(0, (value / total) * 100)) : 0

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={total}
      className="flex h-[12px] w-[70%] items-center"
    >
      <div className="h-[10px] flex-1 overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-[999px] ${muted ? 'bg-gray-400' : 'bg-[linear-gradient(90deg,#305CDD_0%,#0C215C_100%)]'}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
