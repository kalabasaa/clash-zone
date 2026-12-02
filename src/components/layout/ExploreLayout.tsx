import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { SearchPanel } from '../search/SearchPanel'
import { GameList } from '../search/GameList'
import Button from '../common/Button'
import { SortButton, type SortOption } from '../common/SortButton'
import { Pagination } from '../common/Pagination'
import { DetailsPanel } from '../details/DetailsPanel'
import type { ExploreCategory, GameEntry, Village } from '../../data/gameData'

type SortKey = 'name' | 'village' | 'category'

const SORT_OPTIONS: SortOption<SortKey>[] = [
  { value: 'name', label: 'Name' },
  { value: 'village', label: 'Village' },
  { value: 'category', label: 'Category' },
]

const DEFAULT_PAGE_SIZE = 12
const MOBILE_QUERY = '(max-width: 900px)'

export type ExploreLayoutProps = {
  title: string
  searchPlaceholder: string
  villages: Village[]
  categories: ExploreCategory[]
  entries: GameEntry[]
  pageSize?: number
}

export function ExploreLayout(props: ExploreLayoutProps) {
  const [searchParams] = useSearchParams()
  return <ExploreContent key={searchParams.toString()} {...props} />
}

function ExploreContent({
  title,
  searchPlaceholder,
  villages,
  categories,
  entries,
  pageSize = DEFAULT_PAGE_SIZE,
}: ExploreLayoutProps) {
  const [searchParams] = useSearchParams()

  const villagesById = useMemo(() => Object.fromEntries(villages.map((v) => [v.id, v])), [villages])
  const categoriesById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories])
  const villageNames = useMemo(() => Object.fromEntries(villages.map((v) => [v.id, v.name])), [villages])
  const categoryLabels = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), [categories])

  const initialVillageId = searchParams.get('village')
  const initialCategoryId = searchParams.get('category')
  const validVillage = initialVillageId && villagesById[initialVillageId] ? initialVillageId : null
  const validCategory =
    initialCategoryId &&
    categoriesById[initialCategoryId] &&
    (!validVillage || categoriesById[initialCategoryId].villageIds.includes(validVillage))
      ? initialCategoryId
      : null

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') ?? '')
  const [selectedVillageId, setSelectedVillageId] = useState<string | null>(validVillage)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(validCategory)
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [selectedEntry, setSelectedEntry] = useState<GameEntry | null>(null)

  const mainRef = useRef<HTMLElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)

  const availableCategories = useMemo(
    () => (selectedVillageId ? categories.filter((c) => c.villageIds.includes(selectedVillageId)) : categories),
    [categories, selectedVillageId],
  )

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setPage(1)
  }

  const handleSelectVillage = (villageId: string | null) => {
    setSelectedVillageId(villageId)
    setPage(1)
    if (villageId && selectedCategoryId && !categoriesById[selectedCategoryId]?.villageIds.includes(villageId)) {
      setSelectedCategoryId(null)
    }
  }

  const handleSelectCategory = (categoryId: string | null) => {
    setSelectedCategoryId(categoryId)
    setPage(1)
  }

  const handleSort = (value: SortKey, direction: 'asc' | 'desc') => {
    setSortKey(value)
    setSortDirection(direction)
    setPage(1)
  }

  const sortedEntries = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    const filtered = entries.filter((entry) => {
      if (selectedVillageId && entry.villageId !== selectedVillageId) return false
      if (selectedCategoryId && entry.categoryId !== selectedCategoryId) return false
      if (term && !entry.name.toLowerCase().includes(term)) return false
      return true
    })

    return [...filtered].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'name') cmp = a.name.localeCompare(b.name)
      if (sortKey === 'village') cmp = (villageNames[a.villageId] ?? '').localeCompare(villageNames[b.villageId] ?? '')
      if (sortKey === 'category') cmp = (categoryLabels[a.categoryId] ?? '').localeCompare(categoryLabels[b.categoryId] ?? '')
      if (cmp === 0) cmp = a.name.localeCompare(b.name)
      return sortDirection === 'asc' ? cmp : -cmp
    })
  }, [entries, searchTerm, selectedVillageId, selectedCategoryId, sortKey, sortDirection, villageNames, categoryLabels])

  const totalPages = Math.max(1, Math.ceil(sortedEntries.length / pageSize))

  const currentPage = Math.min(page, totalPages)
  const pageEntries = sortedEntries.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const handlePageChange = (next: number) => {
    setPage(Math.min(Math.max(next, 1), totalPages))
    if (window.matchMedia(MOBILE_QUERY).matches) {
      mainRef.current?.scrollIntoView({ block: 'start' })
    } else {
      mainRef.current?.scrollTo({ top: 0 })
    }
  }

  const handleSelectEntry = (entry: GameEntry) => {
    setSelectedEntry(entry)

    if (window.matchMedia(MOBILE_QUERY).matches) {
      window.requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
    }
  }

  const selectedIndex = selectedEntry
    ? sortedEntries.findIndex((e) => e.villageId === selectedEntry.villageId && e.categoryId === selectedEntry.categoryId && e.id === selectedEntry.id)
    : -1
  const prevEntry = selectedIndex > 0 ? sortedEntries[selectedIndex - 1] : undefined
  const nextEntry = selectedIndex >= 0 && selectedIndex < sortedEntries.length - 1 ? sortedEntries[selectedIndex + 1] : undefined

  const contextTitle = selectedVillageId ? villagesById[selectedVillageId]?.name : `All ${title}`
  const contextSubtitle = selectedCategoryId ? categoriesById[selectedCategoryId]?.label : null

  useEffect(() => {
    if (!isSidebarOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSidebarOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isSidebarOpen])

  return (
    <div className="explore-page">
      <SearchPanel
        heading="Explore"
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        searchValue={searchTerm}
        onSearchChange={handleSearch}
        searchPlaceholder={searchPlaceholder}
        villages={villages}
        selectedVillageId={selectedVillageId}
        onSelectVillage={handleSelectVillage}
        categories={availableCategories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      {isSidebarOpen && <div className="explore-sidebar-scrim" onClick={() => setIsSidebarOpen(false)} />}

      <div className="explore-content-area">
        <main className="explore-main" ref={mainRef}>
          <div className="explore-toolbar">
            <div className="explore-toolbar-title">
              <h1 className="explore-context-title">
                {contextTitle}
                {contextSubtitle && <span className="explore-context-subtitle"> · {contextSubtitle}</span>}
              </h1>
              <p className="explore-context-count" aria-live="polite">
                {sortedEntries.length} {sortedEntries.length === 1 ? 'entry' : 'entries'}
              </p>
            </div>

            <div className="explore-toolbar-actions">
              <div className="explore-filter-slot">
                <Button
                  label="Filters"
                  color="#4a8a3a"
                  icon={<SlidersHorizontal size={14} />}
                  ariaHasPopup="dialog"
                  ariaExpanded={isSidebarOpen}
                  onClick={() => setIsSidebarOpen(true)}
                />
              </div>
              <SortButton options={SORT_OPTIONS} value={sortKey} direction={sortDirection} onChange={handleSort} />
            </div>
          </div>

          <GameList
            entries={pageEntries}
            selectedEntryId={selectedEntry ? `${selectedEntry.villageId}-${selectedEntry.categoryId}-${selectedEntry.id}` : null}
            onSelectEntry={handleSelectEntry}
          />

          <Pagination
            page={currentPage}
            totalPages={totalPages}
            totalItems={sortedEntries.length}
            pageSize={pageSize}
            onChange={handlePageChange}
          />
        </main>

        <div className={`details-slot ${selectedEntry ? 'is-open' : ''}`} ref={detailsRef}>
          {selectedEntry && (
            <DetailsPanel
              key={`${selectedEntry.villageId}-${selectedEntry.categoryId}-${selectedEntry.id}`}
              entry={selectedEntry}
              village={villagesById[selectedEntry.villageId]}
              category={categoriesById[selectedEntry.categoryId]}
              onClose={() => setSelectedEntry(null)}
              onPrev={prevEntry ? () => setSelectedEntry(prevEntry) : undefined}
              onNext={nextEntry ? () => setSelectedEntry(nextEntry) : undefined}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default ExploreLayout