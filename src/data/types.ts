export type ChamberId = 'home' | 'soul' | 'mind' | 'body'

export interface ThoughtLoop {
  id: string
  text: string
  status: 'open' | 'closed'
  closingNote?: string
  drawnCount: number
  createdAt: number
  closedAt?: number
}

export interface ThresholdMedia {
  id: string
  title: string
  kind: 'file' | 'url'
  blob?: Blob
  url?: string
  mimeType?: string
  createdAt: number
}

export interface DumpBackupPayload {
  version: 1
  exportedAt: number
  loops: ThoughtLoop[]
}

export const CHAMBER_ORDER: ChamberId[] = ['home', 'soul', 'mind', 'body']
