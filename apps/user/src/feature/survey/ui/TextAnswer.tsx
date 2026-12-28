interface TextAnswerProps {
  value: string
  placeholder?: string
  onChange: (value: string) => void
}

/** 자유롭게 적는 칸입니다. */
export const TextAnswer = ({ value, placeholder, onChange }: TextAnswerProps) => (
  <textarea
    value={value}
    placeholder={placeholder}
    onChange={(event) => onChange(event.target.value)}
    className="bg-surface-muted text-text-body placeholder:text-text-sub focus:border-brand-base h-[120px] w-full resize-none rounded-[12px] border border-transparent p-[24px] text-[16px] leading-[165%] outline-none"
  />
)
