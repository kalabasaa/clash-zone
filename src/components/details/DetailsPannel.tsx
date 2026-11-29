import { useState } from 'react'
import { X } from 'lucide-react'
import type { Category, GameEntry, Village } from '../../data/gameData'
import { DetailsTab } from './DetailsTab'
import { Stats } from './Stats'
import { Lore } from './Lore'

type DetailsPannelProps = {
  entry: GameEntry
  village?: Village
  category?: Category
  onClose: () => void
}

const TABS = [
  { id: 'details', label: 'Ingame Details' },
  { id: 'lore', label: 'Ingame Lore' },
]

export function DetailsPannel({ entry, village, category, onClose }: DetailsPannelProps) {
  const [activeTab, setActiveTab] = useState('details')
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="details-pannel">
      <button type="button" className="details-pannel-close" onClick={onClose} aria-label="Close details">
        <X size={18} />
      </button>

      <div className={`details-pannel-media village-${entry.villageId}`}>
        {!imgFailed ? (
          <img src={entry.image} alt={entry.name} onError={() => setImgFailed(true)} />
        ) : (
          <div className="details-pannel-media-fallback" aria-hidden="true">
            {entry.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="details-pannel-body">
        <h2 className="details-pannel-name">{entry.name}</h2>

        <DetailsTab tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

        <div className="details-pannel-content">
          {activeTab === 'details' ? (
            <Stats entry={entry} village={village} category={category} />
          ) : (
            <Lore entry={entry} />
          )}
        </div>
      </div>
    </div>
  )
}

export default DetailsPannel