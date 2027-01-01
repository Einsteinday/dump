import { useCallback, useEffect, useRef, useState } from 'react'
import {
  addMediaFile,
  closeLoop,
  createLoop,
  deleteLoop,
  deleteMedia,
  exportLoopsJson,
  importLoopsJson,
  listLoops,
  listMedia,
  markLoopDrawn,
  reopenLoop,
  updateLoop,
} from './data/storage'
import {
  CHAMBER_ORDER,
  type ChamberId,
  type ThoughtLoop,
  type ThresholdMedia,
} from './data/types'
import { triggerDetentTick } from './lib/haptics'
import { ChamberView } from './views/ChamberView'
import { HomeView } from './views/HomeView'
import { MindView } from './views/MindView'
import { SoulView } from './views/SoulView'

export function App() {
  const [loops, setLoops] = useState<ThoughtLoop[]>([])
  const [mediaList, setMediaList] = useState<ThresholdMedia[]>([])
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeChamber, setActiveChamber] = useState<ChamberId>('home')

  const shaftRef = useRef<HTMLDivElement | null>(null)
  const activeChamberRef = useRef<ChamberId>('home')
  const scrollRafRef = useRef<number | null>(null)
  const feedbackTimer = useRef<number | null>(null)

  const openCount = loops.filter((loop) => loop.status === 'open').length

  useEffect(() => {
    let active = true
    void (async () => {
      const [loadedLoops, loadedMedia] = await Promise.all([
        listLoops(),
        listMedia(),
      ])
      if (!active) return
      setLoops(loadedLoops)
      setMediaList(loadedMedia)
    })()

    return () => {
      active = false
      if (feedbackTimer.current !== null) {
        window.clearTimeout(feedbackTimer.current)
      }
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current)
      }
    }
  }, [])

  const scrollToChamber = useCallback((target: ChamberId) => {
    const shaft = shaftRef.current
    if (!shaft) return
    const index = CHAMBER_ORDER.indexOf(target)
    if (index === -1) return
    triggerDetentTick()
    shaft.scrollTo({
      top: index * shaft.clientHeight,
      behavior: 'smooth',
    })
  }, [])

  const handleScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null
      const shaft = shaftRef.current
      if (!shaft || shaft.clientHeight === 0) return

      const progress = shaft.scrollTop / shaft.clientHeight
      setScrollProgress(progress)

      const index = Math.round(progress)
      const nextChamber =
        CHAMBER_ORDER[Math.min(Math.max(index, 0), CHAMBER_ORDER.length - 1)]
      if (nextChamber !== activeChamberRef.current) {
        activeChamberRef.current = nextChamber
        setActiveChamber(nextChamber)
        triggerDetentTick()
      }
    })
  }, [])

  const handleCapture = useCallback((text: string) => {
    void (async () => {
      const updated = await createLoop(text)
      const nextOpenCount = updated.filter((l) => l.status === 'open').length
      setLoops(updated)
      triggerDetentTick()
      setFeedbackMessage(`Captured · ${nextOpenCount} open`)

      if (feedbackTimer.current !== null) {
        window.clearTimeout(feedbackTimer.current)
      }
      feedbackTimer.current = window.setTimeout(() => {
        setFeedbackMessage(null)
      }, 2400)
    })()
  }, [])

  const handleAddClip = useCallback(async (file: File) => {
    const updated = await addMediaFile(file)
    setMediaList(updated)
  }, [])

  const handleDeleteClip = useCallback(async (id: string) => {
    const updated = await deleteMedia(id)
    setMediaList(updated)
  }, [])

  const handleDrawLoop = useCallback(async (loop: ThoughtLoop) => {
    const updated = await markLoopDrawn(loop)
    setLoops(updated)
  }, [])

  const handleCloseLoop = useCallback(
    async (loop: ThoughtLoop, closingNote?: string) => {
      const updated = await closeLoop(loop, closingNote)
      setLoops(updated)
    },
    [],
  )

  const handleReopenLoop = useCallback(async (loop: ThoughtLoop) => {
    const updated = await reopenLoop(loop)
    setLoops(updated)
  }, [])

  const handleUpdateLoopText = useCallback(
    async (loop: ThoughtLoop, text: string) => {
      const updated = await updateLoop({ ...loop, text })
      setLoops(updated)
    },
    [],
  )

  const handleDeleteLoop = useCallback(async (id: string) => {
    const updated = await deleteLoop(id)
    setLoops(updated)
  }, [])

  const handleExportBackup = useCallback(async () => {
    const json = await exportLoopsJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `dump-backup-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }, [])

  const handleImportBackup = useCallback(async (raw: string) => {
    const { loops: merged, importedCount } = await importLoopsJson(raw)
    setLoops(merged)
    return importedCount
  }, [])

  return (
    <div className="sanctuary-grain app-shell">
      {/* Whisper-quiet right-edge depth ticks (Home -> Soul -> Mind -> Body) */}
      <nav
        aria-label="Vertical depth"
        className="pointer-events-none absolute right-2.5 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-2.5"
      >
        {CHAMBER_ORDER.map((chamber) => {
          const isActive = chamber === activeChamber
          return (
            <button
              key={chamber}
              type="button"
              onClick={() => scrollToChamber(chamber)}
              aria-label={`Go to ${chamber}`}
              className="pointer-events-auto flex h-[22px] w-[18px] items-center justify-center cursor-pointer focus:outline-none"
            >
              <span
                className="block rounded-full transition-all duration-500"
                style={{
                  width: '2px',
                  height: isActive ? '18px' : '7px',
                  backgroundColor: isActive
                    ? 'var(--accent-amber-light)'
                    : 'rgba(234, 229, 220, 0.24)',
                  boxShadow: isActive
                    ? '0 0 8px rgba(223, 184, 146, 0.45)'
                    : 'none',
                  transitionTimingFunction: 'var(--ease-calm)',
                }}
              />
            </button>
          )
        })}
      </nav>

      <div
        ref={shaftRef}
        onScroll={handleScroll}
        className="descent-shaft"
      >
        <HomeView
          feedbackMessage={feedbackMessage}
          scrollProgress={scrollProgress}
          onCapture={handleCapture}
          onDescend={() => scrollToChamber('soul')}
        />

        <SoulView
          mediaList={mediaList}
          onAddClip={handleAddClip}
          onDeleteClip={handleDeleteClip}
          onAscend={() => scrollToChamber('home')}
          onDescend={() => scrollToChamber('mind')}
        />

        <MindView
          loops={loops}
          onDrawLoop={handleDrawLoop}
          onCloseLoop={handleCloseLoop}
          onReopenLoop={handleReopenLoop}
          onUpdateLoopText={handleUpdateLoopText}
          onDeleteLoop={handleDeleteLoop}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
          onAscend={() => scrollToChamber('soul')}
          onDescend={() => scrollToChamber('body')}
        />

        <ChamberView
          id="body"
          openCount={openCount}
          onAscend={() => scrollToChamber('mind')}
          onReturnHome={() => scrollToChamber('home')}
        />
      </div>
    </div>
  )
}

export default App
