type Tab = {
  id: string
  label: string
}

type DetailsTabProps = {
  tabs: Tab[]
  activeTab: string
  onChange: (tabId: string) => void
}

export function DetailsTab({ tabs, activeTab, onChange }: DetailsTabProps) {
  return (
    <div className="details-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === activeTab}
          className={`details-tab ${tab.id === activeTab ? 'is-active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default DetailsTab