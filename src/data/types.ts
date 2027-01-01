export type AspectId = 'soul' | 'mind' | 'body'

export interface AspectMeta {
  id: AspectId
  folio: string
  label: string
  ghostText: string
  subtitle: string
  placeholderHeading: string
  placeholderNote: string
  imageSrc: string
  imageAlt: string
  bezelAngle: number
}

export interface ThoughtLoop {
  id: string
  text: string
  status: 'open' | 'closed'
  closingNote?: string
  drawnCount: number
  createdAt: number
  closedAt?: number
}

export const ASPECT_ORDER: AspectId[] = ['soul', 'mind', 'body']

export const ASPECTS: Record<AspectId, AspectMeta> = {
  soul: {
    id: 'soul',
    folio: '01 / SOUL',
    label: 'Soul',
    ghostText: 'SOUL',
    subtitle: 'Step through a quiet threshold',
    placeholderHeading: 'The Threshold',
    placeholderNote:
      'Your full-bleed reel & inspiration shelf will live here. Calm entry, zero noise.',
    imageSrc: './portal/soul.jpg',
    imageAlt: 'Warm afternoon light slanting across linen and plaster',
    bezelAngle: -28,
  },
  mind: {
    id: 'mind',
    folio: '02 / MIND',
    label: 'Mind',
    ghostText: 'MIND',
    subtitle: 'Follow a strange little spark',
    placeholderHeading: 'The Room',
    placeholderNote:
      'Your late-night broadsheet desk and single-thought randomizer will live here.',
    imageSrc: './portal/mind.jpg',
    imageAlt: 'Rain-streaked night window with warm city bokeh',
    bezelAngle: 0,
  },
  body: {
    id: 'body',
    folio: '03 / BODY',
    label: 'Body',
    ghostText: 'BODY',
    subtitle: 'Return to ground before sleep',
    placeholderHeading: 'The Exit',
    placeholderNote:
      'Your lightweight physical continuity check-in will live here. No streaks, just presence.',
    imageSrc: './portal/body.jpg',
    imageAlt: 'Gentle ripples on dark mineral water over river stones',
    bezelAngle: 28,
  },
}
