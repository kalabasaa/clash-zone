type Tab = {
  id: string
  label: string
}

type DetailsTabsProps = {
  tabs: Tab[]
  activeTab: string
  onChange: (tabId: string) => void
}

export function DetailsTabs({ tabs, activeTab, onChange }: DetailsTabsProps) {
  return (
    <div className="details-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`details-tab-${tab.id}`}
          aria-selected={tab.id === activeTab}
          aria-controls={`details-tabpanel-${tab.id}`}
          className={`details-tab ${tab.id === activeTab ? 'is-active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default DetailsTabs
