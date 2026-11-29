import { ExploreLayout } from '../components/layout/ExploreLayout'
import { villages, structureCategoryIds, buildExploreCategories, entriesInCategories } from '../data/gameData'

// Page-specific configuration: which categories and entries the Structures page browses.
const categories = buildExploreCategories(structureCategoryIds)
const entries = entriesInCategories(structureCategoryIds)

export default function Structures() {
  return (
    <ExploreLayout
      title="Structures"
      searchPlaceholder="Search buildings, defenses, traps..."
      villages={villages}
      categories={categories}
      entries={entries}
    />
  )
}
