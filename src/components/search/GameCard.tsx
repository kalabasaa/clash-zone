import { useState } from 'react'
import type { GameEntry } from '../../data/gameData'
import { categoryIcon, villageIcon } from '../common/exploreIcons'

type GameCardProps = {
  entry: GameEntry
  villageName?: string
  categoryLabel?: string
  isSelected?: boolean
  onClick?: (entry: GameEntry) => void
}

/** Deliberately simple: image, name, village and category. Everything else lives in the details panel. */
export function GameCard({ entry, villageName, categoryLabel, isSelected, onClick }: GameCardProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const CategoryIcon = categoryIcon(entry.categoryId)
  const VillageIcon = villageIcon(entry.villageId)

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
          <img src={entry.image} alt={entry.name} loading="lazy" onError={() => setImgFailed(true)} />
        ) : (
          <div className="game-card-media-fallback" aria-hidden="true">
            {entry.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="game-card-body">
        <h3 className="game-card-name">{entry.name}</h3>
        <div className="game-card-meta">
          {categoryLabel && (
            <span className="game-card-tag">
              <CategoryIcon size={11} />
              {categoryLabel}
            </span>
          )}
          {villageName && (
            <span className="game-card-tag game-card-tag-village">
              <VillageIcon size={11} />
              {villageName}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default GameCard