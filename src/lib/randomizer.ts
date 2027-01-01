import type { ThoughtLoop } from '../data/types'

/**
 * Picks a single open loop without decision fatigue.
 * Avoids repeating the current loop when others exist, and gently favors
 * less-drawn thoughts so older sparks surface naturally.
 */
export function pickRandomLoop(
  openLoops: ThoughtLoop[],
  excludeId?: string | null,
): ThoughtLoop | null {
  if (openLoops.length === 0) return null
  if (openLoops.length === 1) return openLoops[0]

  const candidates = excludeId
    ? openLoops.filter((loop) => loop.id !== excludeId)
    : openLoops

  const pool = candidates.length > 0 ? candidates : openLoops
  const minDrawn = Math.min(...pool.map((l) => l.drawnCount ?? 0))
  const freshest = pool.filter((l) => (l.drawnCount ?? 0) <= minDrawn + 1)
  const target = freshest.length > 0 ? freshest : pool

  const index = Math.floor(Math.random() * target.length)
  return target[index] ?? null
}

export function formatRelativeAge(timestamp: number): string {
  const diffMs = Math.max(0, Date.now() - timestamp)
  const mins = Math.floor(diffMs / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
