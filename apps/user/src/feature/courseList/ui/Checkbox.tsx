export interface CheckboxProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export const Checkbox = ({ label, checked, onChange }: CheckboxProps) => {
  return (
    <label className="mx-[12px] my-[8px] flex cursor-pointer items-center gap-[12px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`peer-focus-visible:ring-line-focus flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 ${checked ? 'border-brand-base bg-brand-base' : 'border-line-strong bg-surface-page'}`}
      >
        {checked ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 6.5L4.8 8.8L9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-text-on-brand"
            />
          </svg>
        ) : null}
      </span>
      <span className="text-text-body text-[16px] leading-[165%]">{label}</span>
    </label>
  )
}
