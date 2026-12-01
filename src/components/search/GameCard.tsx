import { useState } from 'react'
import type { GameEntry } from '../../data/gameData'

type GameCardProps = {
  entry: GameEntry
  isSelected?: boolean
  onClick?: (entry: GameEntry) => void
}

/** Deliberately simple: image and name. Everything else lives in the details panel. */
export function GameCard({ entry, isSelected, onClick }: GameCardProps) {
  const sources = [entry.image, ...(entry.imageFallbacks ?? [])]
  const [sourceIndex, setSourceIndex] = useState(0)
  const imgFailed = sourceIndex >= sources.length

  return (
    <article
      className={`game-card village-${entry.villageId} ${onClick ? 'is-clickable' : ''} ${isSelected ? 'is-selected' : ''}`}
      onClick={onClick ? () => onClick(entry) : undefined}
      role={onClick ? 'button' : undefined}
      aria-pressed={onClick ? Boolean(isSelected) : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick(entry)
              }
            }
          : undefined
      }
    >
      <div className="game-card-media">
        {!imgFailed ? (
          <img src={sources[sourceIndex]} alt={entry.name} loading="lazy" onError={() => setSourceIndex(i => i + 1)} />
        ) : (
          <div className="game-card-media-fallback" aria-hidden="true">
            {entry.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="game-card-body">
        <h3 className="game-card-name">{entry.name}</h3>
      </div>
    </article>
  )
}

export default GameCard