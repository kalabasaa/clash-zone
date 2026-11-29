import { X } from 'lucide-react'
import type { Village } from '../../data/gameData'
import { SearchBar } from './SearchBar'
import { SearchFilters } from './SearchFilters'

type SearchPanelProps = {
  heading: string
  isOpen: boolean
  onClose: () => void
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder: string
  villages: Village[]
  selectedVillageId: string | null
  onSelectVillage: (villageId: string | null) => void
  categories: { id: string; label: string }[]
  selectedCategoryId: string | null
  onSelectCategory: (categoryId: string | null) => void
}

/**
 * The Explore sidebar. The heading and search box stay put while the filters scroll on their own
 * (see `.explore-sidebar-scroll`), so the panel never drives the main content's scrollbar.
 */
export function SearchPanel({
  heading,
  isOpen,
  onClose,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  villages,
  selectedVillageId,
  onSelectVillage,
  categories,
  selectedCategoryId,
  onSelectCategory,
}: SearchPanelProps) {
  return (
    <aside className={`explore-sidebar ${isOpen ? 'is-open' : ''}`} aria-label={`${heading} filters`}>
      <div className="explore-sidebar-header">
        <h2>{heading}</h2>
        <button type="button" className="explore-sidebar-close" onClick={onClose} aria-label="Close filters">
          <X size={18} />
        </button>
      </div>
      <div className="explore-sidebar-search">
        <SearchBar value={searchValue} onChange={onSearchChange} placeholder={searchPlaceholder} />
      </div>
      <div className="explore-sidebar-scroll">
        <SearchFilters
          villages={villages}
          selectedVillageId={selectedVillageId}
          onSelectVillage={onSelectVillage}
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={onSelectCategory}
        />
      </div>
    </aside>
  )
}

export default SearchPanel
