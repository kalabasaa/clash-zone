import { ExploreLayout } from '../components/layout/ExploreLayout'
import { armyVillages, armyCategoryIds, buildExploreCategories, entriesInCategories } from '../data/gameData'


const categories = buildExploreCategories(armyCategoryIds)
const entries = entriesInCategories(armyCategoryIds)

export default function Army() {
  return (
    <ExploreLayout
      title="Army"
      searchPlaceholder="Search troops, heroes, spells..."
      villages={armyVillages()}
      categories={categories}
      entries={entries}
    />
  )
}