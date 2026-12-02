import type { GameEntry } from '../../data/gameData'

type StatsProps = {
  entry: GameEntry
  levelIndex?: number
}

//show available stats for each troops and structures
export function Stats({ entry, levelIndex = 0 }: StatsProps) {
  const levels = entry.levels ?? []
  const rows = levels.length > 0 ? levels[levelIndex]?.stats ?? [] : entry.stats ?? []

  //safe stop
  if (rows.length === 0 && levels.length === 0) {
    return <p className="details-empty">No numerical stats are available for this entry yet.</p>
  }

  return (
    <div className="details-stats-wrap">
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