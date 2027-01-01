const DB_NAME = 'dump-sanctuary-db'
const DB_VERSION = 1

export const STORES = {
  LOOPS: 'thoughtLoops',
  MEDIA: 'thresholdMedia',
} as const

let dbPromise: Promise<IDBDatabase> | null = null

export function openDumpDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORES.LOOPS)) {
        const loopStore = db.createObjectStore(STORES.LOOPS, { keyPath: 'id' })
        loopStore.createIndex('createdAt', 'createdAt', { unique: false })
        loopStore.createIndex('status', 'status', { unique: false })
      }
      if (!db.objectStoreNames.contains(STORES.MEDIA)) {
        const mediaStore = db.createObjectStore(STORES.MEDIA, { keyPath: 'id' })
        mediaStore.createIndex('createdAt', 'createdAt', { unique: false })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => {
      dbPromise = null
      reject(request.error ?? new Error('Failed to open IndexedDB'))
    }
  })

  return dbPromise
}

export async function idbGetAll<T>(storeName: string): Promise<T[]> {
  const db = await openDumpDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly')
    const store = tx.objectStore(storeName)
    const req = store.getAll()
    req.onsuccess = () => resolve((req.result as T[]) ?? [])
    req.onerror = () => reject(req.error ?? new Error(`Failed reading ${storeName}`))
  })
}

export async function idbPut<T>(storeName: string, value: T): Promise<void> {
  const db = await openDumpDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    tx.objectStore(storeName).put(value)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error ?? new Error(`Failed writing ${storeName}`))
  })
}

export async function idbDelete(storeName: string, id: string): Promise<void> {
  const db = await openDumpDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    tx.objectStore(storeName).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error ?? new Error(`Failed deleting from ${storeName}`))
  })
}
