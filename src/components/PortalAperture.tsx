import { useRef, useState } from 'react'
import { ASPECT_ORDER, ASPECTS, type AspectId } from '../data/types'

interface PortalApertureProps {
  activeAspect: AspectId
  rotationStep: number
  onStep: (delta: -1 | 1) => void
  onEnter: () => void
}

export function PortalAperture({
  activeAspect,
  rotationStep,
  onStep,
  onEnter,
}: PortalApertureProps) {
  const dragStartX = useRef<number | null>(null)
  const didDrag = useRef(false)
  const [dragOffset, setDragOffset] = useState(0)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX
    didDrag.current = false
    setDragOffset(0)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    const dx = e.clientX - dragStartX.current
    if (Math.abs(dx) > 10) {
      didDrag.current = true
    }
    // Soft rubber-band resistance for calm mechanical feel
    const clamped = Math.max(-72, Math.min(72, dx * 0.55))
    setDragOffset(clamped)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    const dx = e.clientX - dragStartX.current
    dragStartX.current = null
    setDragOffset(0)

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    if (Math.abs(dx) >= 38) {
      // Swipe left -> next aspect (+1), swipe right -> previous aspect (-1)
      onStep(dx < 0 ? 1 : -1)
    } else if (!didDrag.current) {
      onEnter()
    }
  }

  const handlePointerCancel = () => {
    dragStartX.current = null
    didDrag.current = false
    setDragOffset(0)
  }

  const bezelRotation = rotationStep * 32 + dragOffset * 0.22

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Ghosted editorial wordmark tucked behind upper portal rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-7 h-[64px] w-full overflow-hidden flex items-end justify-center"
      >
        {ASPECT_ORDER.map((id) => {
          const isActive = id === activeAspect
          const aspect = ASPECTS[id]
          return (
            <span
              key={id}
              className="absolute bottom-0 text-[54px] sm:text-[58px] font-light leading-none tracking-[0.26em] pl-[0.26em] uppercase transition-all duration-500"
              style={{
                color: 'var(--ink-ghost)',
                transitionTimingFunction: 'var(--ease-calm)',
                opacity: isActive ? 1 : 0,
                transform: isActive
                  ? `translateX(${dragOffset * 0.25}px) translateY(0px) scale(1)`
                  : 'translateY(10px) scale(0.96)',
              }}
            >
              {aspect.ghostText}
            </span>
          )
        })}
      </div>

      {/* Interactive Sculptural Portal */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`Enter ${ASPECTS[activeAspect].label}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onEnter()
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            onStep(-1)
          } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            onStep(1)
          }
        }}
        className="portal-outer-ring relative z-10 cursor-pointer touch-pan-y p-[15px] transition-transform duration-300 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-canvas)]"
        style={{
          width: 'min(70vw, 272px)',
          height: 'min(70vw, 272px)',
        }}
      >
        {/* Rotating warm brushed-brass bezel ring */}
        <div
          className="portal-brass-ring relative h-full w-full p-[14px]"
          style={{
            transform: `rotate(${bezelRotation}deg)`,
          }}
        >
          {/* Delicate engraved dial ticks around the brass bezel */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          >
            <circle
              cx="120"
              cy="120"
              r="113"
              fill="none"
              stroke="#5c3f22"
              strokeWidth="0.75"
              strokeDasharray="1.5 14.2"
            />
            <circle
              cx="120"
              cy="120"
              r="103"
              fill="none"
              stroke="#fff6e8"
              strokeWidth="0.6"
              opacity="0.6"
            />
          </svg>

          {/* Counter-rotate inner lens so photography stays upright while brass bezel turns */}
          <div
            className="portal-inner-lip relative h-full w-full overflow-hidden p-[4px]"
            style={{
              transform: `rotate(${-bezelRotation}deg)`,
              transition: 'transform 520ms var(--ease-calm)',
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#181715]">
              {ASPECT_ORDER.map((id) => {
                const isActive = id === activeAspect
                const aspect = ASPECTS[id]
                return (
                  <img
                    key={id}
                    src={aspect.imageSrc}
                    alt={aspect.imageAlt}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500"
                    style={{
                      transitionTimingFunction: 'var(--ease-calm)',
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? `scale(1.02) translateX(${dragOffset * 0.14}px)`
                        : 'scale(1.1)',
                    }}
                  />
                )
              })}

              {/* Subtle convex glass reflection */}
              <div className="portal-glass-glare pointer-events-none absolute inset-0 rounded-full" />
              <div
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  boxShadow:
                    'inset 0 10px 20px rgba(0,0,0,0.28), inset 0 -6px 14px rgba(255,235,205,0.12)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
