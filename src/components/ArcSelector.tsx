import { ASPECT_ORDER, ASPECTS, type AspectId } from '../data/types'

interface ArcSelectorProps {
  activeAspect: AspectId
  openCount: number
  onSelect: (id: AspectId) => void
  onStep: (delta: -1 | 1) => void
}

export function ArcSelector({
  activeAspect,
  openCount,
  onSelect,
  onStep,
}: ArcSelectorProps) {
  const activeIdx = ASPECT_ORDER.indexOf(activeAspect)
  const leftId = ASPECT_ORDER[(activeIdx + ASPECT_ORDER.length - 1) % ASPECT_ORDER.length]
  const rightId = ASPECT_ORDER[(activeIdx + 1) % ASPECT_ORDER.length]

  const active = ASPECTS[activeAspect]
  const left = ASPECTS[leftId]
  const right = ASPECTS[rightId]

  const subtitleText =
    activeAspect === 'mind'
      ? `${active.subtitle} · ${openCount} open`
      : active.subtitle

  return (
    <section aria-label="Aspect selector" className="relative w-full select-none">
      {/* Curved 1px hairline arc spanning edge to edge */}
      <div className="relative h-[74px] w-full">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 74"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="arcFadeLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8A8275" stopOpacity="0.18" />
              <stop offset="35%" stopColor="#7A7368" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#7A7368" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="arcFadeRight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7A7368" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#7A7368" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8A8275" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          {/* Left arc segment stopping cleanly before the center < ● > */}
          <path
            d="M -6 66 Q 82 24 164 16"
            fill="none"
            stroke="url(#arcFadeLeft)"
            strokeWidth="1.1"
          />
          {/* Right arc segment starting cleanly after the center < ● > */}
          <path
            d="M 236 16 Q 318 24 406 66"
            fill="none"
            stroke="url(#arcFadeRight)"
            strokeWidth="1.1"
          />
        </svg>

        {/* Left aspect node on the arc */}
        <button
          type="button"
          onClick={() => onSelect(leftId)}
          aria-label={`Select ${left.label}`}
          className="group absolute left-[10%] top-[33px] flex min-h-[48px] min-w-[56px] flex-col items-center justify-start gap-1.5 cursor-pointer transition-opacity duration-300 active:opacity-60 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <span className="h-[8px] w-[8px] rounded-full bg-[#8B8376] transition-transform duration-300 group-hover:scale-125" />
          <span className="text-[13px] font-normal tracking-[0.02em] text-[var(--ink-secondary)]">
            {left.label}
          </span>
        </button>

        {/* Center active indicator: < ● > */}
        <div className="absolute left-1/2 top-[2px] -translate-x-1/2 flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={`Previous aspect (${left.label})`}
            className="flex h-[44px] w-[36px] items-center justify-center text-[var(--ink-secondary)] cursor-pointer transition-transform duration-200 active:-translate-x-0.5 focus:outline-none"
          >
            <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
              <path
                d="M7.5 2L2.5 7L7.5 12"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Active terracotta beacon with soft halo */}
          <span
            aria-hidden="true"
            className="relative flex h-[22px] w-[22px] items-center justify-center"
          >
            <span
              key={activeAspect}
              className="absolute inset-0 rounded-full"
              style={{
                backgroundColor: 'var(--accent-soft)',
                animation: 'counterBump 420ms var(--ease-calm)',
              }}
            />
            <span
              className="relative h-[12px] w-[12px] rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </span>

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={`Next aspect (${right.label})`}
            className="flex h-[44px] w-[36px] items-center justify-center text-[var(--ink-secondary)] cursor-pointer transition-transform duration-200 active:translate-x-0.5 focus:outline-none"
          >
            <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
              <path
                d="M2.5 2L7.5 7L2.5 12"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Right aspect node on the arc */}
        <button
          type="button"
          onClick={() => onSelect(rightId)}
          aria-label={`Select ${right.label}`}
          className="group absolute right-[10%] top-[33px] flex min-h-[48px] min-w-[56px] flex-col items-center justify-start gap-1.5 cursor-pointer transition-opacity duration-300 active:opacity-60 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
        >
          <span className="h-[8px] w-[8px] rounded-full bg-[#8B8376] transition-transform duration-300 group-hover:scale-125" />
          <span className="text-[13px] font-normal tracking-[0.02em] text-[var(--ink-secondary)]">
            {right.label}
          </span>
        </button>
      </div>

      {/* Active aspect title + hairline rule + poetic italic serif subtitle */}
      <div
        key={activeAspect}
        className="animate-settle -mt-3 flex flex-col items-center text-center px-6"
      >
        <h1 className="text-[20px] font-medium tracking-[0.24em] pl-[0.24em] uppercase text-[var(--ink-primary)]">
          {active.label}
        </h1>
        <span
          aria-hidden="true"
          className="mt-2 h-[1.5px] w-[30px] rounded-full bg-[var(--ink-primary)] opacity-80"
        />
        <p
          className="mt-3 text-[15px] italic leading-relaxed text-[var(--ink-secondary)]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {subtitleText}
        </p>
      </div>
    </section>
  )
}
