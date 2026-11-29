import { useState } from 'react'
import type { GameEntry } from '../../data/gameData'

type StatsProps = {
  entry: GameEntry
}

/**
 * Numerical stats only. Shows level-independent `entry.stats` plus, when the entry has per-level data,
 * the stats of the selected level. Starts on the highest available level.
 */
export function Stats({ entry }: StatsProps) {
  const levels = entry.levels ?? []
  const [levelIndex, setLevelIndex] = useState(Math.max(levels.length - 1, 0))

  const selectedLevel = levels[levelIndex]
  const rows = [...(entry.stats ?? []), ...(selectedLevel?.stats ?? [])]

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
