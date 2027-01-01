export interface SanctuaryWorld {
  id: string
  name: string
  src: string
}

export const SANCTUARY_WORLDS: SanctuaryWorld[] = [
  { id: 'overlook', name: 'The Overlook', src: './sanctuary/home.jpg' },
  { id: 'desert-ring', name: 'The Desert Ring', src: './sanctuary/desert-ring.jpg' },
  { id: 'observatory', name: 'The Observatory', src: './sanctuary/observatory.jpg' },
  { id: 'monoliths', name: 'The Monoliths', src: './sanctuary/monoliths.jpg' },
]

const LAST_WORLD_KEY = 'dump.lastWorldIndex.v1'

/**
 * Advances to a fresh Sanctuary world on each app open so every visit
 * greets the user with a different atmosphere without back-to-back repeats.
 */
export function pickOpeningWorldIndex(): number {
  try {
    const raw = window.localStorage.getItem(LAST_WORLD_KEY)
    const prev = raw !== null ? Number.parseInt(raw, 10) : -1
    const next =
      Number.isFinite(prev) && prev >= 0
        ? (prev + 1) % SANCTUARY_WORLDS.length
        : 0
    window.localStorage.setItem(LAST_WORLD_KEY, String(next))
    return next
  } catch {
    return 0
  }
}

export function saveWorldIndex(index: number): void {
  try {
    window.localStorage.setItem(LAST_WORLD_KEY, String(index))
  } catch {
    // Ignore restricted storage errors
  }
}

export function getTimeGreeting(name: string, now = new Date()): {
  greeting: string
  timePhrase: 'today' | 'tonight'
} {
  const hour = now.getHours()
  if (hour >= 5 && hour < 12) {
    return { greeting: `Good morning, ${name}`, timePhrase: 'today' }
  }
  if (hour >= 12 && hour < 17) {
    return { greeting: `Good afternoon, ${name}`, timePhrase: 'today' }
  }
  return { greeting: `Good evening, ${name}`, timePhrase: 'tonight' }
}
