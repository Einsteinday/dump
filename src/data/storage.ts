import type { ThoughtLoop } from './types'

const STORAGE_KEY = 'dump.thoughtLoops.v1'

const SEED_LOOPS: ThoughtLoop[] = [
  {
    id: 'seed-1',
    text: 'Why do late-night rain sounds make complex problems feel smaller?',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 18,
  },
  {
    id: 'seed-2',
    text: 'Sketch a one-page essay on how architecture shapes quiet attention.',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 14,
  },
  {
    id: 'seed-3',
    text: 'Look up Japanese joinery joints that hold without nails or glue.',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 11,
  },
  {
    id: 'seed-4',
    text: 'Revisit that paragraph about finishing one small thing instead of planning ten.',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
  },
  {
    id: 'seed-5',
    text: 'Try brewing hojicha late at night instead of scrolling after 10pm.',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: 'seed-6',
    text: 'Collect three short film stills with warm amber light for the Soul threshold.',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
]

export function loadLoops(): ThoughtLoop[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_LOOPS))
      return SEED_LOOPS
    }
    const parsed = JSON.parse(raw) as ThoughtLoop[]
    return Array.isArray(parsed) ? parsed : SEED_LOOPS
  } catch {
    return SEED_LOOPS
  }
}

export function addLoop(text: string): ThoughtLoop[] {
  const trimmed = text.trim()
  const existing = loadLoops()
  if (!trimmed) return existing

  const next: ThoughtLoop = {
    id: `loop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: trimmed,
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now(),
  }

  const updated = [next, ...existing]
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage quota errors in restricted webviews
  }
  return updated
}
