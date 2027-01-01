import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import type { ThoughtLoop } from '../data/types'
import { triggerDetentTick } from '../lib/haptics'
import { formatRelativeAge, pickRandomLoop } from '../lib/randomizer'

interface MindViewProps {
  loops: ThoughtLoop[]
  onDrawLoop: (loop: ThoughtLoop) => Promise<void>
  onCloseLoop: (loop: ThoughtLoop, closingNote?: string) => Promise<void>
  onReopenLoop: (loop: ThoughtLoop) => Promise<void>
  onUpdateLoopText: (loop: ThoughtLoop, text: string) => Promise<void>
  onDeleteLoop: (id: string) => Promise<void>
  onExportBackup: () => Promise<void>
  onImportBackup: (raw: string) => Promise<number>
  onAscend: () => void
  onDescend: () => void
}

export function MindView({
  loops,
  onDrawLoop,
  onCloseLoop,
  onReopenLoop,
  onUpdateLoopText,
  onDeleteLoop,
  onExportBackup,
  onImportBackup,
  onAscend,
  onDescend,
}: MindViewProps) {
  const openLoops = loops.filter((l) => l.status === 'open')
  const closedLoops = loops.filter((l) => l.status === 'closed')

  const [drawnId, setDrawnId] = useState<string | null>(null)
  const [closingMode, setClosingMode] = useState(false)
  const [closingNote, setClosingNote] = useState('')
  const [whisper, setWhisper] = useState<string | null>(null)

  // Quiet Shelf drawer state
  const [shelfOpen, setShelfOpen] = useState(false)
  const [shelfTab, setShelfTab] = useState<'open' | 'closed'>('open')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')
  const [backupMessage, setBackupMessage] = useState<string | null>(null)

  const importInputRef = useRef<HTMLInputElement | null>(null)
  const whisperTimerRef = useRef<number | null>(null)

  const drawnLoop = drawnId
    ? openLoops.find((l) => l.id === drawnId) ?? null
    : null

  const flashWhisper = (text: string) => {
    setWhisper(text)
    if (whisperTimerRef.current !== null) {
      window.clearTimeout(whisperTimerRef.current)
    }
    whisperTimerRef.current = window.setTimeout(() => {
      setWhisper(null)
    }, 2200)
  }

  const handleDraw = async (excludeCurrent = false) => {
    const picked = pickRandomLoop(openLoops, excludeCurrent ? drawnId : null)
    if (!picked) {
      setDrawnId(null)
      return
    }
    triggerDetentTick()
    setClosingMode(false)
    setClosingNote('')
    setDrawnId(picked.id)
    await onDrawLoop(picked)
  }

  const handleConfirmClose = async (e: FormEvent) => {
    e.preventDefault()
    if (!drawnLoop) return
    triggerDetentTick()
    await onCloseLoop(drawnLoop, closingNote)
    setClosingMode(false)
    setClosingNote('')
    setDrawnId(null)
    flashWhisper('Loop closed')
  }

  const handleSaveEdit = async (loop: ThoughtLoop) => {
    const trimmed = editingText.trim()
    setEditingId(null)
    if (!trimmed || trimmed === loop.text) return
    await onUpdateLoopText(loop, trimmed)
  }

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      const count = await onImportBackup(text)
      setBackupMessage(`Imported ${count} loops`)
    } catch {
      setBackupMessage('Could not read backup file')
    }
  }

  const shelfItems = shelfTab === 'open' ? openLoops : closedLoops

  return (
    <section
      aria-label="02 · Mind — The Room"
      className="descent-chamber flex flex-col justify-between px-7"
      style={{
        background:
          'radial-gradient(100% 70% at 50% 42%, rgba(20, 22, 28, 0.65) 0%, #0C0D10 74%)',
      }}
    >
      {/* Top waypoint bar */}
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
          02 · MIND
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              triggerDetentTick()
              setBackupMessage(null)
              setShelfOpen(true)
            }}
            className="flex min-h-[44px] items-center px-2 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-secondary)] transition-colors duration-300 hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Shelf · {openLoops.length}
          </button>

          <button
            type="button"
            onClick={onAscend}
            aria-label="Ascend to Soul"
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

      {/* Center Stage: Stillness OR Single Drawn Thought Spotlight */}
      <main className="mx-auto flex w-full max-w-[330px] flex-1 flex-col items-center justify-center text-center">
        {!drawnLoop ? (
          <div className="animate-settle flex flex-col items-center">
            {whisper && (
              <span
                role="status"
                aria-live="polite"
                className="mb-5 text-[10px] tracking-[0.22em] uppercase text-[var(--accent-amber)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {whisper}
              </span>
            )}

            <h2
              className="text-[32px] font-light leading-[1.2] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {openLoops.length === 0
                ? 'The room is clear.'
                : openLoops.length === 1
                  ? '1 open loop.'
                  : `${openLoops.length} open loops.`}
            </h2>

            <p className="mt-4 max-w-[260px] text-[14px] font-light leading-[1.65] text-[var(--ink-secondary)]">
              {openLoops.length === 0
                ? 'Drop a thought from the Overlook whenever a spark arrives.'
                : 'Draw one thought. Close it, or set it back down without guilt.'}
            </p>

            {openLoops.length > 0 && (
              <button
                type="button"
                onClick={() => void handleDraw(false)}
                className="sanctuary-glass mt-9 min-h-[48px] rounded-full px-8 text-[11px] tracking-[0.22em] uppercase text-[var(--ink-primary)] hover:border-[var(--border-hairline-strong)] cursor-pointer focus:outline-none"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Draw one
              </button>
            )}
          </div>
        ) : (
          <div key={drawnLoop.id} className="animate-settle flex w-full flex-col items-center">
            <span
              className="mb-6 text-[10px] tracking-[0.22em] uppercase text-[var(--ink-muted)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Captured {formatRelativeAge(drawnLoop.createdAt)}
            </span>

            <p
              className="text-[26px] font-light leading-[1.35] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {drawnLoop.text}
            </p>

            <div className="mt-10 w-full">
              {!closingMode ? (
                <div className="flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      triggerDetentTick()
                      setClosingMode(true)
                    }}
                    className="min-h-[48px] w-full max-w-[240px] rounded-full border text-[11px] tracking-[0.22em] uppercase text-[var(--ink-primary)] transition-colors duration-300 cursor-pointer focus:outline-none"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      borderColor: 'rgba(200, 138, 86, 0.45)',
                      backgroundColor: 'var(--accent-amber-soft)',
                    }}
                  >
                    Close loop
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openLoops.length > 1 ? void handleDraw(true) : setDrawnId(null)
                    }
                    className="min-h-[44px] px-4 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] cursor-pointer focus:outline-none"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {openLoops.length > 1 ? 'Draw another' : 'Set down'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => void handleConfirmClose(e)}
                  className="animate-settle flex w-full flex-col items-center gap-4"
                >
                  <input
                    type="text"
                    autoFocus
                    value={closingNote}
                    onChange={(e) => setClosingNote(e.target.value)}
                    placeholder="Optional closing note..."
                    aria-label="Optional closing note"
                    className="w-full border-b border-[var(--border-hairline-strong)] bg-transparent py-2.5 text-center text-[14px] font-light text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-amber)] focus:outline-none"
                  />

                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="min-h-[44px] rounded-full border px-6 text-[10px] tracking-[0.22em] uppercase text-[var(--ink-primary)] cursor-pointer focus:outline-none"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        borderColor: 'rgba(200, 138, 86, 0.45)',
                        backgroundColor: 'var(--accent-amber-soft)',
                      }}
                    >
                      Confirm close
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setClosingMode(false)
                        setClosingNote('')
                      }}
                      className="min-h-[44px] px-3 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-secondary)] cursor-pointer focus:outline-none"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom vertical descent cue into Body */}
      <footer
        className="flex items-center justify-center"
        style={{
          paddingBottom: 'max(22px, calc(env(safe-area-inset-bottom) + 12px))',
        }}
      >
        <button
          type="button"
          onClick={onDescend}
          aria-label="Descend to Body"
          className="flex min-h-[44px] min-w-[120px] flex-col items-center justify-center gap-1.5 cursor-pointer text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-secondary)] focus:outline-none"
        >
          <span
            className="text-[10px] tracking-[0.26em] uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            BODY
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

      {/* Quiet Shelf Archive Drawer */}
      {shelfOpen && (
        <div
          className="absolute inset-0 z-30 flex flex-col justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setShelfOpen(false)}
        >
          <div
            className="flex h-[82%] flex-col border-t border-[var(--border-hairline)] bg-[#0E1014] px-6 pt-5"
            style={{
              paddingBottom: 'max(22px, calc(env(safe-area-inset-bottom) + 14px))',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportFile(e)}
              className="hidden"
            />

            {/* Shelf Header + Open/Closed whisper tabs */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setShelfTab('open')}
                  className="min-h-[44px] text-[11px] tracking-[0.2em] uppercase transition-colors cursor-pointer focus:outline-none"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color:
                      shelfTab === 'open'
                        ? 'var(--ink-primary)'
                        : 'var(--ink-muted)',
                  }}
                >
                  Open · {openLoops.length}
                </button>
                <button
                  type="button"
                  onClick={() => setShelfTab('closed')}
                  className="min-h-[44px] text-[11px] tracking-[0.2em] uppercase transition-colors cursor-pointer focus:outline-none"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color:
                      shelfTab === 'closed'
                        ? 'var(--ink-primary)'
                        : 'var(--ink-muted)',
                  }}
                >
                  Closed · {closedLoops.length}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShelfOpen(false)}
                className="min-h-[44px] px-2 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Done
              </button>
            </div>

            {/* Quiet hairline ledger */}
            <div className="my-2 flex-1 overflow-y-auto">
              {shelfItems.length === 0 ? (
                <p className="py-12 text-center text-[13px] font-light text-[var(--ink-muted)]">
                  {shelfTab === 'open'
                    ? 'No open loops right now.'
                    : 'No closed loops yet.'}
                </p>
              ) : (
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {shelfItems.map((loop) => {
                    const isEditing = editingId === loop.id
                    return (
                      <li key={loop.id} className="py-4">
                        {isEditing ? (
                          <div className="flex flex-col gap-2">
                            <input
                              type="text"
                              autoFocus
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') void handleSaveEdit(loop)
                                if (e.key === 'Escape') setEditingId(null)
                              }}
                              className="w-full border-b border-[var(--border-hairline-strong)] bg-transparent pb-1.5 text-[15px] font-light text-[var(--ink-primary)] focus:outline-none"
                            />
                            <div className="flex gap-4">
                              <button
                                type="button"
                                onClick={() => void handleSaveEdit(loop)}
                                className="min-h-[36px] text-[10px] tracking-[0.18em] uppercase text-[var(--accent-amber)] cursor-pointer"
                                style={{ fontFamily: 'var(--font-mono)' }}
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="min-h-[36px] text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] cursor-pointer"
                                style={{ fontFamily: 'var(--font-mono)' }}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p
                              className="text-[16px] font-light leading-[1.45] text-[var(--ink-primary)]"
                              style={{ fontFamily: 'var(--font-serif)' }}
                            >
                              {loop.text}
                            </p>

                            {loop.closingNote && (
                              <p className="mt-1.5 text-[12px] italic text-[var(--ink-secondary)]">
                                — {loop.closingNote}
                              </p>
                            )}

                            <div className="mt-2 flex items-center justify-between">
                              <span
                                className="text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]"
                                style={{ fontFamily: 'var(--font-mono)' }}
                              >
                                {formatRelativeAge(loop.closedAt ?? loop.createdAt)}
                              </span>

                              <div className="flex items-center gap-4">
                                {loop.status === 'open' ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setDrawnId(loop.id)
                                        setClosingMode(false)
                                        setShelfOpen(false)
                                      }}
                                      className="min-h-[36px] text-[10px] tracking-[0.16em] uppercase text-[var(--accent-amber)] cursor-pointer"
                                      style={{ fontFamily: 'var(--font-mono)' }}
                                    >
                                      Focus
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingId(loop.id)
                                        setEditingText(loop.text)
                                      }}
                                      className="min-h-[36px] text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                                      style={{ fontFamily: 'var(--font-mono)' }}
                                    >
                                      Edit
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => void onReopenLoop(loop)}
                                    className="min-h-[36px] text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                                    style={{ fontFamily: 'var(--font-mono)' }}
                                  >
                                    Reopen
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => {
                                    if (drawnId === loop.id) setDrawnId(null)
                                    void onDeleteLoop(loop.id)
                                  }}
                                  className="min-h-[36px] text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Quiet JSON Backup Footer */}
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => {
                    void onExportBackup()
                    setBackupMessage('Backup exported')
                  }}
                  className="min-h-[44px] text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="min-h-[44px] text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer focus:outline-none"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Import JSON
                </button>
              </div>

              {backupMessage && (
                <span
                  className="text-[10px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {backupMessage}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
