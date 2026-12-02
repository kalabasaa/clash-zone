import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { structureCategoryIds, type Category, type GameEntry, type Village } from '../../data/gameData'
import { DetailsTabs } from './DetailsTabs'
import { Stats } from './Stats'
import { Details } from './Details'
import { LevelSelector } from './LevelSelector'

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
  const [view, setView] = useState<'portrait' | 'icon'>(entry.portrait ? 'portrait' : 'icon')
  const [levelIndex, setLevelIndex] = useState(0)
  const [sourceIndex, setSourceIndex] = useState(0)
  const level = entry.levels?.[levelIndex]
  const baseSources =
    view === 'portrait' && entry.portrait
      ? [entry.portrait, entry.image, ...(entry.imageFallbacks ?? [])]
      : [entry.image, ...(entry.imageFallbacks ?? [])]
  const sources = level?.image ? [level.image, ...(level.imageFallbacks ?? []), ...baseSources] : baseSources
  const imgFailed = sourceIndex >= sources.length
  const levelNumbers = (entry.levels ?? []).map((l) => l.level)
  const hasLevels = levelNumbers.length > 1
  const isStructure = (structureCategoryIds as readonly string[]).includes(entry.categoryId)
  const canStepDown = levelIndex > 0
  const canStepUp = levelIndex < levelNumbers.length - 1

  const changeLevel = (index: number) => {
    setLevelIndex(index)
    setSourceIndex(0)
  }

  const switchView = (next: 'portrait' | 'icon') => {
    setView(next)
    setSourceIndex(0)
  }

  return (
    <div className="details-panel" aria-label={`${entry.name} details`}>
      <button type="button" className="details-panel-close" onClick={onClose} aria-label="Close details">
        <X size={18} />
      </button>

      <div className={`details-panel-media village-${entry.villageId}`}>
        {!imgFailed ? (
          <img src={sources[sourceIndex]} alt={entry.name} onError={() => setSourceIndex(i => i + 1)} />
        ) : (
          <div className="details-panel-media-fallback" aria-hidden="true">
            {entry.name.charAt(0)}
          </div>
        )}
        {hasLevels && isStructure && (
          <>
            <button
              type="button"
              className="details-media-arrow is-left"
              onClick={() => changeLevel(levelIndex - 1)}
              disabled={!canStepDown}
              aria-label="Previous level"
            >
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              className="details-media-arrow is-right"
              onClick={() => changeLevel(levelIndex + 1)}
              disabled={!canStepUp}
              aria-label="Next level"
            >
              <ArrowRight size={20} strokeWidth={2.5} />
            </button>
          </>
        )}
        {entry.portrait && (
          <div className="details-panel-switch" role="group" aria-label="Image type">
            <button type="button" className={view === 'portrait' ? 'is-active' : ''} onClick={() => switchView('portrait')}>
              Portrait
            </button>
            <button type="button" className={view === 'icon' ? 'is-active' : ''} onClick={() => switchView('icon')}>
              Icon
            </button>
          </div>
        )}
      </div>

      <div className="details-panel-body">
        <h2 className="details-panel-name">{entry.name}</h2>
        <p className="details-panel-meta">
          {[village?.name, category?.label].filter(Boolean).join(' · ')}
        </p>

        {entry.description && <p className="details-panel-description">{entry.description}</p>}

        {hasLevels && <LevelSelector levels={levelNumbers} index={levelIndex} onChange={changeLevel} />}

        <DetailsTabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

        <div
          className="details-panel-content"
          role="tabpanel"
          id={`details-tabpanel-${activeTab}`}
          aria-labelledby={`details-tab-${activeTab}`}
        >
          {activeTab === 'stats' ? <Stats entry={entry} levelIndex={levelIndex} /> : <Details entry={entry} />}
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