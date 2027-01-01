import { ASPECTS, type AspectId, type ThoughtLoop } from '../data/types'

interface AspectPlaceholderViewProps {
  aspectId: AspectId
  openLoops: ThoughtLoop[]
  onBack: () => void
}

export function AspectPlaceholderView({
  aspectId,
  openLoops,
  onBack,
}: AspectPlaceholderViewProps) {
  const aspect = ASPECTS[aspectId]
  const latestLoop = openLoops[0]

  return (
    <div className="animate-settle flex h-full w-full flex-col justify-between px-6 py-2">
      {/* Quiet broadsheet top return bar */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="-ml-2 flex min-h-[44px] items-center gap-2 px-2 text-[14px] font-normal text-[var(--ink-secondary)] cursor-pointer transition-colors hover:text-[var(--ink-primary)] active:opacity-60 focus:outline-none"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Portal</span>
        </button>

        <span
          className="text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {aspect.folio}
        </span>
      </header>

      {/* Quiet centered editorial placeholder */}
      <main className="flex flex-1 flex-col items-center justify-center text-center px-3">
        <div className="portal-outer-ring mb-7 h-[108px] w-[108px] p-[7px]">
          <div className="portal-brass-ring h-full w-full p-[6px]">
            <div className="h-full w-full overflow-hidden rounded-full bg-[#181715]">
              <img
                src={aspect.imageSrc}
                alt={aspect.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <p
          className="text-[11px] tracking-[0.18em] uppercase text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {aspect.label} · Placeholder
        </p>

        <h1
          className="mt-3 text-[34px] font-light leading-tight tracking-[-0.01em] text-[var(--ink-primary)]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {aspect.placeholderHeading}
        </h1>

        <p
          className="mt-2 text-[15px] italic text-[var(--ink-secondary)]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {aspect.subtitle}
        </p>

        <div
          aria-hidden="true"
          className="my-7 h-[1px] w-16 bg-[var(--rule-hairline)]"
        />

        <p className="max-w-[30ch] text-[14px] leading-relaxed text-[var(--ink-secondary)]">
          {aspect.placeholderNote}
        </p>

        {aspectId === 'mind' && latestLoop && (
          <div className="mt-8 w-full max-w-[300px] border-t border-[var(--rule-hairline)] pt-5 text-left">
            <div className="flex items-center justify-between">
              <span
                className="text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Latest captured spark
              </span>
              <span
                className="text-[10px] tracking-[0.12em] uppercase text-[var(--accent)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {openLoops.length} open
              </span>
            </div>
            <p
              className="mt-2 text-[15px] leading-relaxed text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              “{latestLoop.text}”
            </p>
          </div>
        )}
      </main>

      {/* Bottom quiet return trigger */}
      <footer className="pb-4 flex justify-center">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-5 text-[12px] tracking-[0.14em] uppercase text-[var(--ink-secondary)] border-b border-[var(--rule-hairline)] cursor-pointer transition-colors hover:text-[var(--ink-primary)] hover:border-[var(--ink-primary)] focus:outline-none"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Return to Home
        </button>
      </footer>
    </div>
  )
}
