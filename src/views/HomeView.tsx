import { useMemo, useState } from 'react'
import { DumpBar } from '../components/DumpBar'
import { triggerDetentTick } from '../lib/haptics'
import {
  getTimeGreeting,
  pickOpeningWorldIndex,
  SANCTUARY_WORLDS,
  saveWorldIndex,
} from '../lib/worlds'

interface HomeViewProps {
  feedbackMessage: string | null
  scrollProgress: number
  onCapture: (text: string) => void
  onDescend: () => void
}

export function HomeView({
  feedbackMessage,
  scrollProgress,
  onCapture,
  onDescend,
}: HomeViewProps) {
  const [worldIndex, setWorldIndex] = useState<number>(() =>
    pickOpeningWorldIndex(),
  )

  const { greeting, timePhrase } = useMemo(() => getTimeGreeting('Robin'), [])

  // Smooth parallax & gentle veil as the user descends from Home (0) into Soul (1)
  const homeExit = Math.min(Math.max(scrollProgress, 0), 1)
  const parallaxY = homeExit * 54
  const contentOpacity = Math.max(0, 1 - homeExit * 1.15)
  const contentLift = homeExit * -18

  const handleCycleWorld = () => {
    triggerDetentTick()
    setWorldIndex((prev) => {
      const next = (prev + 1) % SANCTUARY_WORLDS.length
      saveWorldIndex(next)
      return next
    })
  }

  return (
    <section
      aria-label="Home — The Overlook"
      className="descent-chamber flex flex-col justify-between"
    >
      {/* Crossfading 4-world Sanctuary backdrop with slow ambient drift + scroll parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: `translate3d(0, ${parallaxY}px, 0)`,
          willChange: 'transform',
        }}
      >
        {SANCTUARY_WORLDS.map((world, idx) => (
          <img
            key={world.id}
            src={world.src}
            alt=""
            className="sanctuary-drift absolute inset-0 h-full w-full object-cover object-center select-none transition-opacity duration-1000"
            style={{
              opacity: idx === worldIndex ? 1 : 0,
              transitionTimingFunction: 'var(--ease-calm)',
            }}
          />
        ))}
      </div>

      {/* Atmospheric scrim: preserves upper sky & middle horizon, grounds lower mist for greeting & input */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 13, 16, 0.42) 0%, rgba(12, 13, 16, 0) 24%, rgba(12, 13, 16, 0) 48%, rgba(12, 13, 16, 0.66) 72%, rgba(12, 13, 16, 0.94) 90%, #0C0D10 100%)',
        }}
      />

      {/* Extra obsidian veil that softly deepens as you descend into Soul */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0C0D10]"
        style={{ opacity: homeExit * 0.62 }}
      />

      {/* Top-left Ref 1 monolith vertical light bar + D U M P (tap to shift world) */}
      <header
        className="settle-1 relative z-10 flex items-center justify-between px-6"
        style={{
          paddingTop: 'max(24px, calc(env(safe-area-inset-top) + 14px))',
          opacity: contentOpacity,
        }}
      >
        <button
          type="button"
          onClick={handleCycleWorld}
          aria-label={`DUMP — ${SANCTUARY_WORLDS[worldIndex].name}. Tap to shift world`}
          className="dump-monolith-btn flex min-h-[44px] items-center gap-3.5 cursor-pointer select-none focus:outline-none"
        >
          <span className="dump-monolith" aria-hidden="true" />
          <span className="text-[16px] font-normal tracking-[0.42em] text-[var(--ink-primary)]">
            DUMP
          </span>
        </button>
      </header>

      {/* Lower mist zone: Ref 1 greeting + expressive headline + capture bar + single vertical descent */}
      <footer
        className="relative z-10 flex flex-col"
        style={{
          paddingBottom: 'max(20px, calc(env(safe-area-inset-bottom) + 10px))',
          opacity: contentOpacity,
          transform: `translate3d(0, ${contentLift}px, 0)`,
          willChange: 'transform, opacity',
        }}
      >
        {/* Greeting & headline positioned cleanly in the lower mist above the capture bar */}
        <div className="settle-2 px-7 pb-3">
          <div className="mb-2 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[5px] w-[5px] rounded-full"
              style={{
                backgroundColor: 'var(--accent-amber-light)',
                boxShadow: '0 0 10px rgba(223, 184, 146, 0.55)',
              }}
            />
            <span className="text-[14px] font-light tracking-[0.02em] text-[var(--ink-secondary)]">
              {greeting}
            </span>
          </div>

          <h1 className="text-[32px] font-light leading-[1.16] tracking-[-0.015em] text-[var(--ink-primary)]">
            What&apos;s on
            <br />
            <span
              className="italic font-normal pr-1.5"
              style={{
                fontFamily: 'var(--font-serif)',
                color: 'var(--accent-amber-light)',
              }}
            >
              your mind
            </span>
            {timePhrase}?
          </h1>
        </div>

        {/* Instant smoked-glass capture bar */}
        <div className="settle-3">
          <DumpBar onCapture={onCapture} feedbackMessage={feedbackMessage} />
        </div>

        {/* Whisper-quiet descent cue */}
        <div className="settle-4 mt-3 flex justify-center">
          <button
            type="button"
            onClick={onDescend}
            aria-label="Descend into Soul"
            className="flex min-h-[44px] min-w-[120px] flex-col items-center justify-center gap-1.5 cursor-pointer text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] active:scale-[0.97] focus:outline-none"
          >
            <span
              className="text-[10px] tracking-[0.26em] uppercase"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              DESCEND
            </span>
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              aria-hidden="true"
              className="descend-breathe"
            >
              <path
                d="M1.5 1.5L7 6.5L12.5 1.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </footer>
    </section>
  )
}
