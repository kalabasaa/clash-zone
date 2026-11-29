import type { FieldRow, GameEntry } from '../../data/gameData'

type DetailsProps = {
  entry: GameEntry
}

/** Non-numerical information. Anything the entry does not have is simply not rendered. */
export function Details({ entry }: DetailsProps) {
  const rows: FieldRow[] = []
  if (entry.requirement) rows.push({ label: 'Unlocks at', value: entry.requirement })
  if (entry.details) rows.push(...entry.details)

  if (!entry.description && rows.length === 0) {
    return <p className="details-empty">No details are available for this entry yet.</p>
  }

  return (
    <div className="details-info">
      {entry.description && <p className="details-description">{entry.description}</p>}
      {rows.length > 0 && (
        <dl className="details-stats">
          {rows.map((row) => (
            <div className="details-stats-row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

export default Details
