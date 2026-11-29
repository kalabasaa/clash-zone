import type { GameEntry } from '../../data/gameData'

type LoreProps = {
  entry: GameEntry
}

export function Lore({ entry }: LoreProps) {
  if (!entry.description) {
    return <p className="details-empty">No lore available for this entry yet.</p>
  }

  return <p className="details-lore-text">{entry.description}</p>
}

export default Lore