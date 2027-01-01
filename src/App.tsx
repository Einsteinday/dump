import { useCallback, useEffect, useRef, useState } from 'react'
import { addLoop, loadLoops } from './data/storage'
import { ASPECT_ORDER, type AspectId, type ThoughtLoop } from './data/types'
import { triggerDetentTick } from './lib/haptics'
import { AspectPlaceholderView } from './views/AspectPlaceholderView'
import { HomeView } from './views/HomeView'

export function App() {
  // Start centered on Mind, matching the Rev 3 light mockup
  const [activeAspect, setActiveAspect] = useState<AspectId>('mind')
  const [rotationStep, setRotationStep] = useState(0)
  const [enteredAspect, setEnteredAspect] = useState<AspectId | null>(null)
  const [loops, setLoops] = useState<ThoughtLoop[]>(() => loadLoops())
  const [counterBumpKey, setCounterBumpKey] = useState(0)
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)
  const feedbackTimer = useRef<number | null>(null)

  const openLoops = loops.filter((loop) => loop.status === 'open')

  useEffect(() => {
    return () => {
      if (feedbackTimer.current !== null) {
        window.clearTimeout(feedbackTimer.current)
      }
    }
  }, [])

  const handleStepAspect = useCallback((delta: -1 | 1) => {
    triggerDetentTick()
    setRotationStep((prev) => prev + delta)
    setActiveAspect((current) => {
      const idx = ASPECT_ORDER.indexOf(current)
      const nextIdx = (idx + delta + ASPECT_ORDER.length) % ASPECT_ORDER.length
      return ASPECT_ORDER[nextIdx]
    })
  }, [])

  const handleSelectAspect = useCallback(
    (target: AspectId) => {
      if (target === activeAspect) return
      const currentIdx = ASPECT_ORDER.indexOf(activeAspect)
      const targetIdx = ASPECT_ORDER.indexOf(target)
      const forwardDist = (targetIdx - currentIdx + ASPECT_ORDER.length) % ASPECT_ORDER.length
      const delta: -1 | 1 = forwardDist === 1 ? 1 : -1
      triggerDetentTick()
      setRotationStep((prev) => prev + delta)
      setActiveAspect(target)
    },
    [activeAspect],
  )

  const handleCapture = useCallback((text: string) => {
    const updated = addLoop(text)
    const nextOpenCount = updated.filter((l) => l.status === 'open').length
    setLoops(updated)
    setCounterBumpKey((k) => k + 1)
    triggerDetentTick()
    setFeedbackMessage(`Captured · ${nextOpenCount} open`)

    if (feedbackTimer.current !== null) {
      window.clearTimeout(feedbackTimer.current)
    }
    feedbackTimer.current = window.setTimeout(() => {
      setFeedbackMessage(null)
    }, 2200)
  }, [])

  const handleEnterAspect = useCallback((id: AspectId) => {
    triggerDetentTick()
    setEnteredAspect(id)
  }, [])

  return (
    <div className="paper-grain app-shell">
      {enteredAspect ? (
        <AspectPlaceholderView
          aspectId={enteredAspect}
          openLoops={openLoops}
          onBack={() => setEnteredAspect(null)}
        />
      ) : (
        <HomeView
          activeAspect={activeAspect}
          rotationStep={rotationStep}
          openCount={openLoops.length}
          counterBumpKey={counterBumpKey}
          feedbackMessage={feedbackMessage}
          onSelectAspect={handleSelectAspect}
          onStepAspect={handleStepAspect}
          onEnterAspect={handleEnterAspect}
          onCapture={handleCapture}
        />
      )}
    </div>
  )
}

export default App
