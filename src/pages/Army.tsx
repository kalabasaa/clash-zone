import { ExploreLayout } from '../components/layout/ExploreLayout'
import { villages, armyCategoryIds, buildExploreCategories, entriesInCategories } from '../data/gameData'

// Page-specific configuration: which categories and entries the Army page browses.
const categories = buildExploreCategories(armyCategoryIds)
const entries = entriesInCategories(armyCategoryIds)

export default function Army() {
  return (
    <ExploreLayout
      title="Army"
      searchPlaceholder="Search troops, heroes, spells..."
      villages={villages}
      categories={categories}
      entries={entries}
    />
  )
}
