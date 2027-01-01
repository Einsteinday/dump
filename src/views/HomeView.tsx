import { DumpBar } from '../components/DumpBar'

interface HomeViewProps {
  feedbackMessage: string | null
  onCapture: (text: string) => void
  onDescend: () => void
}

export function HomeView({
  feedbackMessage,
  onCapture,
  onDescend,
}: HomeViewProps) {
  return (
    <section
      aria-label="Home — The Overlook"
      className="descent-chamber flex flex-col justify-between"
    >
      {/* Full-bleed Sanctuary Overlook vista */}
      <img
        src="./sanctuary/home.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Subtle atmospheric scrims only where top wordmark and lower mist live */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 13, 16, 0.36) 0%, rgba(12, 13, 16, 0) 24%, rgba(12, 13, 16, 0) 56%, rgba(12, 13, 16, 0.72) 84%, rgba(12, 13, 16, 0.96) 100%)',
        }}
      />

      {/* Top-left wordmark — pure and unobstructed */}
      <header
        className="relative z-10 flex items-center justify-start px-7"
        style={{
          paddingTop: 'max(28px, calc(env(safe-area-inset-top) + 16px))',
        }}
      >
        <span className="select-none text-[16px] font-normal tracking-[0.42em] text-[var(--ink-primary)]">
          DUMP
        </span>
      </header>

      {/* Bottom mist zone: instant capture + single vertical descent cue */}
      <footer
        className="relative z-10 flex flex-col items-center gap-4"
        style={{
          paddingBottom: 'max(22px, calc(env(safe-area-inset-bottom) + 12px))',
        }}
      >
        <DumpBar onCapture={onCapture} feedbackMessage={feedbackMessage} />

        <button
          type="button"
          onClick={onDescend}
          aria-label="Descend into Soul"
          className="flex min-h-[44px] min-w-[120px] flex-col items-center justify-center gap-1.5 cursor-pointer text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] focus:outline-none"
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
      </footer>
    </section>
  )
}
