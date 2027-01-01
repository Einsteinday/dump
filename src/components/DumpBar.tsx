import { useState, type FormEvent } from 'react'

interface DumpBarProps {
  onCapture: (text: string) => void
  feedbackMessage: string | null
}

export function DumpBar({ onCapture, feedbackMessage }: DumpBarProps) {
  const [value, setValue] = useState('')
  const hasText = value.trim().length > 0

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onCapture(trimmed)
    setValue('')
  }

  return (
    <div className="w-full px-6">
      {/* Quiet transient confirmation whisper in the lower mist */}
      <div className="mb-2.5 flex h-[18px] items-center justify-center">
        <span
          role="status"
          aria-live="polite"
          className="text-[10px] tracking-[0.18em] uppercase transition-all duration-500"
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--ink-secondary)',
            opacity: feedbackMessage ? 1 : 0,
            transform: feedbackMessage ? 'translateY(0)' : 'translateY(4px)',
            transitionTimingFunction: 'var(--ease-calm)',
          }}
        >
          {feedbackMessage ?? ''}
        </span>
      </div>

      {/* Smoked translucent glass capture pill matching Rev 4 Sanctuary Home */}
      <form
        onSubmit={handleSubmit}
        className="sanctuary-glass mx-auto flex h-[54px] w-full max-w-[348px] items-center rounded-full pl-5 pr-1.5"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Drop a thought..."
          aria-label="Drop a thought"
          enterKeyHint="send"
          className="h-full flex-1 bg-transparent text-[15px] font-light tracking-[0.01em] text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:outline-none"
        />

        <button
          type="submit"
          aria-label="Dump thought"
          disabled={!hasText}
          className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full cursor-pointer disabled:cursor-default focus:outline-none"
        >
          <span
            className="flex h-[36px] w-[36px] items-center justify-center rounded-full border transition-all duration-300"
            style={{
              borderColor: hasText
                ? 'var(--border-hairline-strong)'
                : 'var(--border-hairline)',
              backgroundColor: hasText
                ? 'rgba(234, 229, 220, 0.12)'
                : 'rgba(234, 229, 220, 0.03)',
              color: hasText ? 'var(--ink-primary)' : 'var(--ink-secondary)',
              transitionTimingFunction: 'var(--ease-calm)',
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 11.2V2.8M7 2.8L3.4 6.4M7 2.8L10.6 6.4"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </form>
    </div>
  )
}
