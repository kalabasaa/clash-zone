import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type LevelSelectorProps = {
  levels: number[]
  index: number
  onChange: (index: number) => void
}

export function LevelSelector({ levels, index, onChange }: LevelSelectorProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const active = track?.querySelector<HTMLElement>('.level-chip.is-active')
    if (!track || !active) return
    const target = active.offsetLeft - track.clientWidth / 2 + active.clientWidth / 2
    track.scrollTo({ left: target, behavior: 'smooth' })
  }, [index])

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.7, behavior: 'smooth' })
  }

  return (
    <div className="level-selector" role="group" aria-label="Level">
      <div className="level-selector-head">
        <span className="level-selector-label">Level</span>
        <span className="level-selector-count">
          {levels[index]} / {levels[levels.length - 1]}
        </span>
      </div>
      <div className="level-selector-row">
        <button type="button" className="level-scroll-btn" onClick={() => scrollBy(-1)} aria-label="Scroll levels left">
          <ChevronLeft size={16} />
        </button>
        <div className="level-selector-track" ref={trackRef}>
          {levels.map((level, i) => (
            <button
              key={level}
              type="button"
              className={`level-chip ${i === index ? 'is-active' : ''}`}
              aria-pressed={i === index}
              onClick={() => onChange(i)}
            >
              {level}
            </button>
          ))}
        </div>
        <button type="button" className="level-scroll-btn" onClick={() => scrollBy(1)} aria-label="Scroll levels right">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default LevelSelector