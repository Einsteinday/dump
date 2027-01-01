import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import type { ThresholdMedia } from '../data/types'
import { triggerDetentTick } from '../lib/haptics'

interface SoulViewProps {
  mediaList: ThresholdMedia[]
  onAddClip: (file: File) => Promise<void>
  onDeleteClip: (id: string) => Promise<void>
  onAscend: () => void
  onDescend: () => void
}

export function SoulView({
  mediaList,
  onAddClip,
  onDeleteClip,
  onAscend,
  onDescend,
}: SoulViewProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [muted, setMuted] = useState(true)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [statusHint, setStatusHint] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const hintTimerRef = useRef<number | null>(null)

  // Pick a random saved clip when media becomes available or active clip is removed
  useEffect(() => {
    if (mediaList.length === 0) {
      setActiveId(null)
      return
    }
    if (!activeId || !mediaList.some((m) => m.id === activeId)) {
      const randomIndex = Math.floor(Math.random() * mediaList.length)
      setActiveId(mediaList[randomIndex].id)
    }
  }, [mediaList, activeId])

  useEffect(() => {
    return () => {
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current)
      }
    }
  }, [])

  const activeClip = useMemo(
    () => mediaList.find((m) => m.id === activeId) ?? null,
    [mediaList, activeId],
  )

  const [objectUrl, setObjectUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!activeClip) {
      setObjectUrl(null)
      return
    }
    if (activeClip.kind === 'url' && activeClip.url) {
      setObjectUrl(activeClip.url)
      return
    }
    if (activeClip.blob) {
      const url = URL.createObjectURL(activeClip.blob)
      setObjectUrl(url)
      return () => URL.revokeObjectURL(url)
    }
    setObjectUrl(null)
  }, [activeClip])

  const showHint = (message: string) => {
    setStatusHint(message)
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current)
    }
    hintTimerRef.current = window.setTimeout(() => {
      setStatusHint(null)
    }, 1800)
  }

  const handleToggleSound = () => {
    if (!activeClip) return
    triggerDetentTick()
    setMuted((prev) => {
      const next = !prev
      showHint(next ? 'Muted' : 'Sound on')
      return next
    })
  }

  const handleShuffleClip = () => {
    if (mediaList.length <= 1) return
    triggerDetentTick()
    const others = mediaList.filter((m) => m.id !== activeId)
    const next = others[Math.floor(Math.random() * others.length)]
    if (next) setActiveId(next.id)
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setUploading(true)
    try {
      await onAddClip(file)
      triggerDetentTick()
      showHint('Clip saved offline')
    } finally {
      setUploading(false)
    }
  }

  return (
    <section
      aria-label="01 · Soul — The Threshold"
      className="descent-chamber flex flex-col justify-between"
      style={{
        background:
          'radial-gradient(120% 80% at 50% 24%, rgba(28, 33, 44, 0.72) 0%, rgba(12, 13, 16, 0.96) 68%, #0C0D10 100%)',
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Full-bleed chromeless ambient video when a clip is saved */}
      {objectUrl && (
        <video
          key={objectUrl}
          src={objectUrl}
          autoPlay
          loop
          muted={muted}
          playsInline
          onClick={handleToggleSound}
          className="absolute inset-0 h-full w-full cursor-pointer object-cover object-center"
        />
      )}

      {/* Atmospheric top & bottom scrims for legibility over video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: objectUrl
            ? 'linear-gradient(180deg, rgba(12, 13, 16, 0.56) 0%, rgba(12, 13, 16, 0) 26%, rgba(12, 13, 16, 0) 64%, rgba(12, 13, 16, 0.86) 100%)'
            : 'none',
        }}
      />

      {/* Top whisper bar */}
      <header
        className="relative z-10 flex items-center justify-between px-7"
        style={{
          paddingTop: 'max(24px, calc(env(safe-area-inset-top) + 12px))',
        }}
      >
        <span
          className="text-[11px] tracking-[0.22em] uppercase text-[var(--ink-secondary)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          01 · SOUL
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              triggerDetentTick()
              setSheetOpen(true)
            }}
            className="flex min-h-[44px] items-center px-2 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-secondary)] transition-colors duration-300 hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Clips{mediaList.length > 0 ? ` · ${mediaList.length}` : ''}
          </button>

          <button
            type="button"
            onClick={onAscend}
            aria-label="Ascend to Home"
            className="flex h-[44px] w-[44px] items-center justify-end cursor-pointer text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] focus:outline-none"
          >
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
              <path
                d="M1.5 6.5L7 1.5L12.5 6.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Center: typographic fallback when empty, or quiet tap hint when video plays */}
      <main className="relative z-10 mx-auto flex max-w-[300px] flex-col items-center px-4 text-center pointer-events-none">
        {!objectUrl ? (
          <div className="pointer-events-auto flex flex-col items-center">
            <h2
              className="text-[30px] font-light leading-[1.2] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              The Threshold
            </h2>
            <p className="mt-4 text-[14px] font-light leading-[1.65] text-[var(--ink-secondary)]">
              Add a short atmospheric clip to mark the shift out of work mode. Saved offline on your device.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="sanctuary-glass mt-7 min-h-[44px] rounded-full px-6 text-[11px] tracking-[0.2em] uppercase text-[var(--ink-primary)] cursor-pointer focus:outline-none"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {uploading ? 'Saving...' : 'Add clip'}
            </button>
          </div>
        ) : (
          <span
            role="status"
            aria-live="polite"
            className="text-[10px] tracking-[0.22em] uppercase text-[var(--ink-primary)] transition-opacity duration-500"
            style={{
              fontFamily: 'var(--font-mono)',
              opacity: statusHint ? 0.85 : 0,
            }}
          >
            {statusHint ?? ''}
          </span>
        )}
      </main>

      {/* Bottom shadow zone: subtle clip controls + instant bypass into Mind */}
      <footer
        className="relative z-10 flex flex-col items-center gap-3 px-7"
        style={{
          paddingBottom: 'max(22px, calc(env(safe-area-inset-bottom) + 12px))',
        }}
      >
        {objectUrl && (
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handleToggleSound}
              className="min-h-[44px] px-2 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] cursor-pointer focus:outline-none"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {muted ? 'Unmute' : 'Mute'}
            </button>
            {mediaList.length > 1 && (
              <button
                type="button"
                onClick={handleShuffleClip}
                className="min-h-[44px] px-2 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] cursor-pointer focus:outline-none"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Next clip
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onDescend}
          aria-label="Enter Mind"
          className="flex min-h-[44px] min-w-[120px] flex-col items-center justify-center gap-1.5 cursor-pointer text-[var(--ink-secondary)] transition-colors duration-300 hover:text-[var(--ink-primary)] focus:outline-none"
        >
          <span
            className="text-[10px] tracking-[0.26em] uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            MIND
          </span>
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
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

      {/* Minimal Clips Manager Sheet */}
      {sheetOpen && (
        <div
          className="absolute inset-0 z-30 flex flex-col justify-end bg-black/65 backdrop-blur-sm"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="flex max-h-[75%] flex-col border-t border-[var(--border-hairline)] bg-[#0E1014] px-6 pt-5"
            style={{
              paddingBottom: 'max(24px, calc(env(safe-area-inset-bottom) + 16px))',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
              <span
                className="text-[11px] tracking-[0.22em] uppercase text-[var(--ink-secondary)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Soul Clips · Offline
              </span>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="min-h-[44px] px-2 text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Done
              </button>
            </div>

            <div className="my-3 flex-1 overflow-y-auto">
              {mediaList.length === 0 ? (
                <p className="py-8 text-center text-[13px] font-light text-[var(--ink-muted)]">
                  No clips saved yet. Add `.mp4` or `.webm` clips from your phone.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {mediaList.map((clip) => {
                    const isCurrent = clip.id === activeId
                    return (
                      <li
                        key={clip.id}
                        className="flex items-center justify-between gap-3 py-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveId(clip.id)
                            setSheetOpen(false)
                          }}
                          className="flex min-h-[44px] flex-1 items-center gap-3 text-left cursor-pointer focus:outline-none"
                        >
                          <span
                            className="h-[6px] w-[6px] shrink-0 rounded-full"
                            style={{
                              backgroundColor: isCurrent
                                ? 'var(--accent-amber)'
                                : 'var(--border-hairline-strong)',
                            }}
                          />
                          <span className="truncate text-[14px] font-light text-[var(--ink-primary)]">
                            {clip.title}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void onDeleteClip(clip.id)}
                          aria-label={`Remove ${clip.title}`}
                          className="min-h-[44px] px-2 text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          Remove
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="sanctuary-glass mt-2 min-h-[48px] w-full rounded-full text-[11px] tracking-[0.2em] uppercase text-[var(--ink-primary)] cursor-pointer focus:outline-none"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {uploading ? 'Saving clip...' : '+ Add video from device'}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
