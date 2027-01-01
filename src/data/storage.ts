import { idbDelete, idbGetAll, idbPut, STORES } from './db'
import type { DumpBackupPayload, ThoughtLoop, ThresholdMedia } from './types'

const LEGACY_LOCAL_KEY = 'dump.thoughtLoops.v1'
const SEEDED_FLAG_KEY = 'dump.seeded.v1'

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
    text: 'Collect three short atmospheric clips with warm dusk light for the Soul threshold.',
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
]

function sortNewestFirst<T extends { createdAt: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.createdAt - a.createdAt)
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export async function listLoops(): Promise<ThoughtLoop[]> {
  try {
    let items = await idbGetAll<ThoughtLoop>(STORES.LOOPS)

    if (items.length === 0 && !window.localStorage.getItem(SEEDED_FLAG_KEY)) {
      // Migrate any legacy localStorage items first, otherwise seed starter loops
      let initial = SEED_LOOPS
      try {
        const legacyRaw = window.localStorage.getItem(LEGACY_LOCAL_KEY)
        if (legacyRaw) {
          const parsed = JSON.parse(legacyRaw) as ThoughtLoop[]
          if (Array.isArray(parsed) && parsed.length > 0) {
            initial = parsed
          }
        }
      } catch {
        // Fall back to SEED_LOOPS
      }

      await Promise.all(initial.map((loop) => idbPut(STORES.LOOPS, loop)))
      try {
        window.localStorage.setItem(SEEDED_FLAG_KEY, '1')
      } catch {
        // Ignore storage errors in restricted webviews
      }
      items = initial
    }

    return sortNewestFirst(items)
  } catch {
    return sortNewestFirst(SEED_LOOPS)
  }
}

export async function createLoop(text: string): Promise<ThoughtLoop[]> {
  const trimmed = text.trim()
  if (!trimmed) return listLoops()

  const next: ThoughtLoop = {
    id: makeId('loop'),
    text: trimmed,
    status: 'open',
    drawnCount: 0,
    createdAt: Date.now(),
  }

  await idbPut(STORES.LOOPS, next)
  return listLoops()
}

export async function updateLoop(loop: ThoughtLoop): Promise<ThoughtLoop[]> {
  await idbPut(STORES.LOOPS, loop)
  return listLoops()
}

export async function closeLoop(
  loop: ThoughtLoop,
  closingNote?: string,
): Promise<ThoughtLoop[]> {
  const note = closingNote?.trim()
  const updated: ThoughtLoop = {
    ...loop,
    status: 'closed',
    closingNote: note || undefined,
    closedAt: Date.now(),
  }
  await idbPut(STORES.LOOPS, updated)
  return listLoops()
}

export async function reopenLoop(loop: ThoughtLoop): Promise<ThoughtLoop[]> {
  const updated: ThoughtLoop = {
    ...loop,
    status: 'open',
    closedAt: undefined,
  }
  await idbPut(STORES.LOOPS, updated)
  return listLoops()
}

export async function markLoopDrawn(loop: ThoughtLoop): Promise<ThoughtLoop[]> {
  const updated: ThoughtLoop = {
    ...loop,
    drawnCount: (loop.drawnCount ?? 0) + 1,
  }
  await idbPut(STORES.LOOPS, updated)
  return listLoops()
}

export async function deleteLoop(id: string): Promise<ThoughtLoop[]> {
  await idbDelete(STORES.LOOPS, id)
  return listLoops()
}

export async function exportLoopsJson(): Promise<string> {
  const loops = await listLoops()
  const payload: DumpBackupPayload = {
    version: 1,
    exportedAt: Date.now(),
    loops,
  }
  return JSON.stringify(payload, null, 2)
}

export async function importLoopsJson(raw: string): Promise<{
  loops: ThoughtLoop[]
  importedCount: number
}> {
  const parsed = JSON.parse(raw) as Partial<DumpBackupPayload> | ThoughtLoop[]
  const incoming = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.loops)
      ? parsed.loops
      : []

  const valid = incoming.filter(
    (item): item is ThoughtLoop =>
      Boolean(item) &&
      typeof item.id === 'string' &&
      typeof item.text === 'string' &&
      (item.status === 'open' || item.status === 'closed'),
  )

  await Promise.all(
    valid.map((item) =>
      idbPut<ThoughtLoop>(STORES.LOOPS, {
        id: item.id,
        text: item.text.trim(),
        status: item.status,
        closingNote: item.closingNote,
        drawnCount: typeof item.drawnCount === 'number' ? item.drawnCount : 0,
        createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
        closedAt: item.closedAt,
      }),
    ),
  )

  const loops = await listLoops()
  return { loops, importedCount: valid.length }
}

/* --- Soul Threshold Media (Offline Video Blobs in IndexedDB) --- */

export async function listMedia(): Promise<ThresholdMedia[]> {
  try {
    const items = await idbGetAll<ThresholdMedia>(STORES.MEDIA)
    return sortNewestFirst(items)
  } catch {
    return []
  }
}

export async function addMediaFile(file: File): Promise<ThresholdMedia[]> {
  const cleanTitle =
    file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Untitled clip'

  const media: ThresholdMedia = {
    id: makeId('clip'),
    title: cleanTitle,
    kind: 'file',
    blob: file,
    mimeType: file.type || 'video/mp4',
    createdAt: Date.now(),
  }

  await idbPut(STORES.MEDIA, media)
  return listMedia()
}

export async function deleteMedia(id: string): Promise<ThresholdMedia[]> {
  await idbDelete(STORES.MEDIA, id)
  return listMedia()
}
