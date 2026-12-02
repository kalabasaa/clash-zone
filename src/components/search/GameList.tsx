import type { GameEntry } from '../../data/gameData'
import { GameCard } from './GameCard'

type GameListProps = {
  entries: GameEntry[]
  selectedEntryId?: string | null
  onSelectEntry?: (entry: GameEntry) => void
}

// list of the cards 
export function GameList({
  entries,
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
          isSelected={`${entry.villageId}-${entry.categoryId}-${entry.id}` === selectedEntryId}
          onClick={onSelectEntry}
        />
      ))}
    </div>
  )
}

export default GameList