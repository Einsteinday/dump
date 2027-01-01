interface ChamberViewProps {
  id: 'soul' | 'mind' | 'body'
  openCount: number
  onAscend: () => void
  onDescend?: () => void
  onReturnHome?: () => void
}

const CHAMBER_COPY = {
  soul: {
    waypoint: '01 · SOUL',
    title: 'The Threshold',
    body: 'A quiet full-bleed clip to leave the day behind before entering your thoughts.',
    nextLabel: 'MIND',
    background:
      'radial-gradient(120% 80% at 50% 24%, rgba(28, 33, 44, 0.72) 0%, rgba(12, 13, 16, 0.96) 68%, #0C0D10 100%)',
  },
  mind: {
    waypoint: '02 · MIND',
    title: 'The Room',
    body: 'One open loop drawn at a time. No backlog, no noise.',
    nextLabel: 'BODY',
    background:
      'radial-gradient(100% 70% at 50% 42%, rgba(20, 22, 28, 0.65) 0%, #0C0D10 74%)',
  },
  body: {
    waypoint: '03 · BODY',
    title: 'Step away from the screen.',
    body: 'Daily physical anchors and nightly reflection arrive in v1.1.',
    nextLabel: 'RETURN',
    background:
      'radial-gradient(110% 60% at 50% 100%, rgba(200, 138, 86, 0.14) 0%, rgba(12, 13, 16, 0.96) 62%, #0C0D10 100%)',
  },
} as const

export function ChamberView({
  id,
  openCount,
  onAscend,
  onDescend,
  onReturnHome,
}: ChamberViewProps) {
  const copy = CHAMBER_COPY[id]
  const isBody = id === 'body'

  return (
    <section
      aria-label={`${copy.waypoint} — ${copy.title}`}
      className="descent-chamber flex flex-col justify-between px-7"
      style={{ background: copy.background }}
    >
      {/* Top hairline separator + whisper waypoint */}
      <header
        className="flex items-center justify-between"
        style={{
          paddingTop: 'max(24px, calc(env(safe-area-inset-top) + 12px))',
        }}
      >
        <span
          className="text-[11px] tracking-[0.22em] uppercase text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {copy.waypoint}
        </span>

        <button
          type="button"
          onClick={onAscend}
          aria-label="Ascend to previous chamber"
          className="flex h-[44px] w-[44px] items-center justify-end cursor-pointer text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] focus:outline-none"
        >
          <svg
            width="14"
            height="8"
            viewBox="0 0 14 8"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.5 6.5L7 1.5L12.5 6.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </header>

      {/* Quiet centered focal point */}
      <main className="mx-auto flex max-w-[300px] flex-col items-center text-center">
        <h2
          className="text-[30px] font-light leading-[1.2] tracking-[-0.01em] text-[var(--ink-primary)]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {copy.title}
        </h2>

        <p className="mt-4 text-[14px] font-light leading-[1.65] text-[var(--ink-secondary)]">
          {copy.body}
        </p>

        {id === 'mind' && (
          <div className="mt-8 flex items-center gap-2.5 border-t border-[var(--border-hairline)] pt-5">
            <span
              className="h-[6px] w-[6px] rounded-full"
              style={{ backgroundColor: 'var(--accent-amber)' }}
              aria-hidden="true"
            />
            <span
              className="text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {openCount === 1 ? '1 open loop' : `${openCount} open loops`}
            </span>
          </div>
        )}
      </main>

      {/* Bottom vertical descent / return cue */}
      <footer
        className="flex items-center justify-center"
        style={{
          paddingBottom: 'max(22px, calc(env(safe-area-inset-bottom) + 12px))',
        }}
      >
        <button
          type="button"
          onClick={isBody ? onReturnHome : onDescend}
          aria-label={isBody ? 'Return to Overlook' : `Descend to ${copy.nextLabel}`}
          className="flex min-h-[44px] min-w-[120px] flex-col items-center justify-center gap-1.5 cursor-pointer text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] focus:outline-none"
        >
          {isBody && (
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 6.5L7 1.5L12.5 6.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span
            className="text-[10px] tracking-[0.26em] uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {copy.nextLabel}
          </span>
          {!isBody && (
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L7 6.5L12.5 1.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </footer>
    </section>
  )
}
