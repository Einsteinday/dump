import { ArcSelector } from '../components/ArcSelector'
import { DumpBar } from '../components/DumpBar'
import { PortalAperture } from '../components/PortalAperture'
import type { AspectId } from '../data/types'

interface HomeViewProps {
  activeAspect: AspectId
  rotationStep: number
  openCount: number
  counterBumpKey: number
  feedbackMessage: string | null
  onSelectAspect: (id: AspectId) => void
  onStepAspect: (delta: -1 | 1) => void
  onEnterAspect: (id: AspectId) => void
  onCapture: (text: string) => void
}

export function HomeView({
  activeAspect,
  rotationStep,
  openCount,
  counterBumpKey,
  feedbackMessage,
  onSelectAspect,
  onStepAspect,
  onEnterAspect,
  onCapture,
}: HomeViewProps) {
  return (
    <div className="animate-settle flex h-full w-full flex-col justify-between">
      {/* Top Masthead Bar */}
      <header className="flex items-center justify-between px-6 pt-2">
        <div className="flex items-start select-none">
          <span className="text-[19px] font-semibold tracking-[0.14em] text-[var(--ink-primary)]">
            DUMP
          </span>
          <span
            aria-hidden="true"
            className="ml-0.5 mt-[2px] h-[6px] w-[6px] rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
          />
        </div>

        <button
          type="button"
          onClick={() => onEnterAspect('mind')}
          aria-label={`${openCount} open loops in Mind`}
          className="flex min-h-[44px] items-center justify-end cursor-pointer focus:outline-none"
        >
          <span
            key={counterBumpKey}
            className={`counter-pill inline-flex h-[32px] min-w-[58px] items-center justify-center gap-2 rounded-full px-3.5 ${
              counterBumpKey > 0 ? 'animate-counter-bump' : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <span className="text-[14px] font-medium tabular-nums text-[var(--ink-primary)]">
              {openCount}
            </span>
          </span>
        </button>
      </header>

      {/* Center Sculptural Portal + Curved Arc Dial */}
      <main className="flex flex-1 flex-col items-center justify-center gap-5 py-2">
        <PortalAperture
          activeAspect={activeAspect}
          rotationStep={rotationStep}
          onStep={onStepAspect}
          onEnter={() => onEnterAspect(activeAspect)}
        />

        <ArcSelector
          activeAspect={activeAspect}
          openCount={openCount}
          onSelect={onSelectAspect}
          onStep={onStepAspect}
        />
      </main>

      {/* Bottom Capture Bar */}
      <footer className="pb-1">
        <DumpBar onCapture={onCapture} feedbackMessage={feedbackMessage} />
      </footer>
    </div>
  )
}
