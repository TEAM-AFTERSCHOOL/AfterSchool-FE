import { useId } from 'react'
import type { AuthCardProps } from './AuthCard.types'

export const AuthCard = ({ title, description, children }: AuthCardProps) => {
  const titleId = useId()

  return (
    <main className="bg-surface-subtle flex min-h-dvh items-center justify-center px-4 py-8">
      <section
        aria-labelledby={titleId}
        className="bg-surface-page border-line-default w-full max-w-[500px] rounded-[12px] border p-6 shadow-[0_2px_8px_rgba(16,24,40,0.10)] sm:p-10"
      >
        <header className="mb-10 flex flex-col gap-2">
          <h1 id={titleId} className="text-text-body text-[28px] leading-[130%] font-bold">
            {title}
          </h1>
          {description && <p className="text-text-sub text-[14px] leading-[160%]">{description}</p>}
        </header>
        {children}
      </section>
    </main>
  )
}
