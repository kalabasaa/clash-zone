
import type { GameEntry } from '../../data/gameData'
import { GameCard } from './GameCard'

type GameListProps = {
  entries: GameEntry[]
  villageNames: Record<string, string>
  categoryLabels: Record<string, string>
  selectedEntryId?: string | null
  onSelectEntry?: (entry: GameEntry) => void
}

export function GameList({
  entries,
  villageNames,
  categoryLabels,
  selectedEntryId,
  onSelectEntry,
}: GameListProps) {
  if (entries.length === 0) {
    return (
      <div className="game-list-empty" role="status">
        <p className="game-list-empty-title">No entries match your filters.</p>
        <p className="game-list-empty-hint">
          Try a different search term, village, or category.
        </p>
      </div>
    )
  }

  return (
    <div className="game-list-grid">
      {entries.map((entry) => (
        <GameCard
          key={`${entry.villageId}-${entry.categoryId}-${entry.id}`}
          entry={entry}
          villageName={villageNames[entry.villageId]}
          categoryLabel={categoryLabels[entry.categoryId]}
          isSelected={entry.id === selectedEntryId}
          onClick={onSelectEntry}
        />
      ))}
    </div>
  )
}

export default GameList
