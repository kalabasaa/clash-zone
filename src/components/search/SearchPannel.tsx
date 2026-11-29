import type { Category, Village } from '../../data/gameData'
import { SearchBar } from './SearchBar'
import { SearchFilters } from './SearchFilters'

type SearchPannelProps = {
  searchValue: string
  onSearchChange: (value: string) => void
  villages: Village[]
  selectedVillageId: string | null
  onSelectVillage: (villageId: string | null) => void
  categories: Category[]
  selectedCategoryId: string | null
  onSelectCategory: (categoryId: string | null) => void
}

export function SearchPannel({
  searchValue,
  onSearchChange,
  villages,
  selectedVillageId,
  onSelectVillage,
  categories,
  selectedCategoryId,
  onSelectCategory,
}: SearchPannelProps) {
  return (
    <div className="search-pannel">
      <div className="search-pannel-scroll">
        <SearchBar value={searchValue} onChange={onSearchChange} placeholder="Search troops, buildings, heroes..." />
        <SearchFilters
          villages={villages}
          selectedVillageId={selectedVillageId}
          onSelectVillage={onSelectVillage}
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={onSelectCategory}
        />
      </div>
    </div>
  )
}

export default SearchPannel