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
    <div className="w-full px-5">
      {/* Quiet transient confirmation whisper above the bar */}
      <div className="mb-2 h-[18px] flex items-center justify-center">
        <span
          role="status"
          aria-live="polite"
          className="text-[11px] tracking-[0.12em] uppercase transition-all duration-300"
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--ink-secondary)',
            opacity: feedbackMessage ? 1 : 0,
            transform: feedbackMessage ? 'translateY(0)' : 'translateY(4px)',
          }}
        >
          {feedbackMessage ?? ''}
        </span>
      </div>

      {/* Bottom dark-ink capture bar matching the tactile charcoal pill in the mockup */}
      <form
        onSubmit={handleSubmit}
        className="dump-bar mx-auto flex h-[54px] w-full max-w-[348px] items-center rounded-full pl-5 pr-1.5 transition-all duration-300 focus-within:ring-2 focus-within:ring-[var(--accent)]/40"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Capture a spark…"
          aria-label="Capture a spark"
          enterKeyHint="send"
          className="h-full flex-1 bg-transparent text-[15px] font-normal tracking-[0.01em] text-[var(--bar-ink)] placeholder:text-[var(--bar-placeholder)] focus:outline-none"
        />

        <button
          type="submit"
          aria-label="Dump idea"
          disabled={!hasText}
          className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full cursor-pointer disabled:cursor-default focus:outline-none"
        >
          <span
            className="flex items-center justify-center rounded-full transition-all duration-300"
            style={{
              width: hasText ? '32px' : '11px',
              height: hasText ? '32px' : '11px',
              backgroundColor: 'var(--accent)',
              boxShadow: hasText
                ? '0 0 0 4px rgba(209, 87, 36, 0.24)'
                : '0 0 0 0px rgba(209, 87, 36, 0)',
              transitionTimingFunction: 'var(--ease-calm)',
            }}
          >
            {hasText && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 11V3M7 3L3.5 6.5M7 3L10.5 6.5"
                  stroke="#FAF7F2"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
        </button>
      </form>
    </div>
  )
}
