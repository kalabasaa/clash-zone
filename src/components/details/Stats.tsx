import { useState } from 'react'
import type { GameEntry } from '../../data/gameData'

type StatsProps = {
  entry: GameEntry
  levelIndex?: number
  onLevelChange?: (index: number) => void
}

/**
 * Numerical stats only. Shows level-independent `entry.stats` plus, when the entry has per-level data,
 * the stats of the selected level. Starts on level 1.
 */
export function Stats({ entry, levelIndex: controlledIndex, onLevelChange }: StatsProps) {
  const levels = entry.levels ?? []
  const [ownIndex, setOwnIndex] = useState(0)
  const levelIndex = controlledIndex ?? ownIndex
  const setLevelIndex = onLevelChange ?? setOwnIndex

  const selectedLevel = levels[levelIndex]
  const rows = levels.length > 0 ? selectedLevel?.stats ?? [] : entry.stats ?? []

  if (rows.length === 0 && levels.length === 0) {
    return <p className="details-empty">No numerical stats are available for this entry yet.</p>
  }

  return (
    <div className="details-stats-wrap">
      {levels.length > 0 && (
        <label className="details-level">
          <span>Level</span>
          <select value={levelIndex} onChange={(e) => setLevelIndex(Number(e.target.value))}>
            {levels.map((l, i) => (
              <option key={l.level} value={i}>
                {l.level}
              </option>
            ))}
          </select>
        </label>
      )}

      {rows.length > 0 ? (
        <dl className="details-stats">
          {rows.map((row) => (
            <div className="details-stats-row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="details-empty">No stats are available for this level.</p>
      )}
    </div>
  )
}

export default Stats