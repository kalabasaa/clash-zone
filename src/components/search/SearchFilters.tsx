import type { Village } from '../../data/gameData'

type FilterCategory = { id: string; label: string }

type SearchFiltersProps = {
  villages: Village[]
  selectedVillageId: string | null
  onSelectVillage: (villageId: string | null) => void
  categories: FilterCategory[]
  selectedCategoryId: string | null
  onSelectCategory: (categoryId: string | null) => void
}

export function SearchFilters({
  villages,
  selectedVillageId,
  onSelectVillage,
  categories,
  selectedCategoryId,
  onSelectCategory,
}: SearchFiltersProps) {
  return (
    <div className="search-filters">
      <section className="search-filters-section">
        <h3 className="search-filters-heading">Village</h3>
        <ul className="search-filters-pills">
          <li>
            <button
              type="button"
              className={`search-filters-pill ${selectedVillageId === null ? 'is-active' : ''}`}
              onClick={() => onSelectVillage(null)}
            >
              All Villages
            </button>
          </li>
          {villages.map((village) => (
            <li key={village.id}>
              <button
                type="button"
                className={`search-filters-pill village-${village.id} ${
                  selectedVillageId === village.id ? 'is-active' : ''
                }`}
                onClick={() => onSelectVillage(village.id)}
              >
                {village.name}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="search-filters-section">
        <h3 className="search-filters-heading">Category</h3>
        <ul className="search-filters-list">
          <li>
            <button
              type="button"
              className={`search-filters-row ${selectedCategoryId === null ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(null)}
            >
              All Categories
            </button>
          </li>
          {categories.map((category) => (
            <li key={category.id}>
              <button
                type="button"
                className={`search-filters-row ${selectedCategoryId === category.id ? 'is-active' : ''}`}
                onClick={() => onSelectCategory(category.id)}
              >
                {category.label}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default SearchFilters