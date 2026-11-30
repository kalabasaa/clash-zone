import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Category, GameEntry, Village } from '../../data/gameData'
import { DetailsTabs } from './DetailsTabs'
import { Stats } from './Stats'
import { Details } from './Details'

type DetailsPanelProps = {
  entry: GameEntry
  village?: Village
  category?: Pick<Category, 'label'>
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
}

const TABS = [
  { id: 'stats', label: 'Stats' },
  { id: 'details', label: 'Details' },
]

export function DetailsPanel({ entry, village, category, onClose, onPrev, onNext }: DetailsPanelProps) {
  const [activeTab, setActiveTab] = useState('stats')
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="details-panel" aria-label={`${entry.name} details`}>
      <button type="button" className="details-panel-close" onClick={onClose} aria-label="Close details">
        <X size={18} />
      </button>

      <div className={`details-panel-media village-${entry.villageId}`}>
        {!imgFailed ? (
          <img src={entry.image} alt={entry.name} onError={() => setImgFailed(true)} />
        ) : (
          <div className="details-panel-media-fallback" aria-hidden="true">
            {entry.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="details-panel-body">
        <h2 className="details-panel-name">{entry.name}</h2>
        <p className="details-panel-meta">
          {[village?.name, category?.label].filter(Boolean).join(' · ')}
        </p>

        <DetailsTabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

        <div
          className="details-panel-content"
          role="tabpanel"
          id={`details-tabpanel-${activeTab}`}
          aria-labelledby={`details-tab-${activeTab}`}
        >
          {activeTab === 'stats' ? <Stats entry={entry} /> : <Details entry={entry} />}
        </div>

        <div className="details-panel-nav">
          <button type="button" className="details-nav-btn" onClick={onPrev} disabled={!onPrev}>
            <ChevronLeft size={16} />
            Previous
          </button>
          <button type="button" className="details-nav-btn" onClick={onNext} disabled={!onNext}>
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default DetailsPanel