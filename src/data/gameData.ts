import { builder, clanCapital, home, rankedBattles } from 'clash-of-clans-data'

import { getEntryImage, getLevelImage } from '../helpers/imagePaths'
import rawData from './gamedata.json'

// A category tile shown inside a village
export type Category = {
  id: string
  label: string
  icon: string
}

// One of the three villages with its intro and categories
export type Village = {
  id: string
  name: string
  hallImage: string
  intro: string
  categories: Category[]
}

// A ranked league shown on the home page
export type League = {
  id: string
  name: string
  image: string
}

// A label and value pair shown in a stats table
export type FieldRow = {
  label: string
  value: string | number
}

// Stats and images for a single level of an entry
export type LevelStats = {
  level: number
  stats: FieldRow[]
  image?: string
  imageFallbacks?: string[]
  images?: Record<string, string>
}

// A troop, building or other item as the pages display it
export type GameEntry = {
  id: string
  name: string
  villageId: string
  categoryId: string
  image: string
  portrait?: string
  imageFallbacks?: string[]
  description?: string
  requirement?: string
  stats?: FieldRow[]
  levels?: LevelStats[]
  details?: FieldRow[]
}

// A category on the explore pages and the villages that have it
export type ExploreCategory = {
  id: string
  label: string
  villageIds: string[]
}

// The three village ids
export type VillageId = 'home-village' | 'builder-base' | 'clan-capital'

// Ore amounts needed for an upgrade
export type OreCost = {
  shinyOre: number
  glowyOre: number
  starryOre: number
}

// Numbers for one level of an item, taken from gamedata.json
export type LevelInfo = {
  level: number
  hitpoints?: number
  damagePerSecond?: number
  damage?: number
  duration?: number
  radius?: number
  healOnActivation?: number
  attackInterval?: number
  attackRange?: number
  townHallLevel?: number
  laboratoryLevel?: number
  requiredBuildingLevel?: number
  upgradeCost?: number
  upgradeResource?: string
  upgradeTime?: string
  upgradeTimeSeconds?: number
  oreCost?: OreCost
}

// A cleaned up item built from gamedata.json
export type GameItem = {
  id: string
  name: string
  description: string
  village: VillageId
  category: string
  image: string
  upgradeResource?: string
  productionBuilding?: string
  productionBuildingLevel?: number
  targets?: string
  housingSpace?: number
  attackInterval?: number
  attackRange?: number
  movementSpeed?: number
  wardenWeight?: number
  healerWeight?: number
  rarity?: string
  hero?: string
  width?: number
  type?: string
  isSuperTroop?: boolean
  isSeasonal?: boolean
  isSquad?: boolean
  maxLevel: number
  levels: LevelInfo[]
}

// A loosely typed item coming from the clash-of-clans-data package
type RawItem = {
  id?: string
  name?: string
  description?: string
  image?: unknown
  images?: Record<string, unknown>
  levels?: RawLevel[]
  [key: string]: unknown
}

// A loosely typed level coming from the clash-of-clans-data package
type RawLevel = {
  level?: number
  images?: Record<string, unknown>
  [key: string]: unknown
}

// A single level record in gamedata.json
type JsonLevel = Record<string, any>

// A single item record in gamedata.json
type JsonItem = {
  _id: number
  name: string
  info?: string
  village?: string
  levels?: JsonLevel[]
  [key: string]: any
}

// Says which package methods feed a village and category
type CategorySource = {
  villageId: string
  categoryId: string
  provider: Record<string, any>
  methods: string[]
}

// Turns a name into a lowercase hyphenated id
const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

// Removes undefined and null fields from an object
const compact = <T extends object>(value: T): T =>
  Object.fromEntries(
    Object.entries(value).filter(([, v]) => v !== undefined && v !== null)
  ) as T

// Formats a number with thousands separators
const format = (value: number) => value.toLocaleString('en-US')

// Converts milliseconds to seconds
const toSeconds = (ms?: number) => (typeof ms === 'number' ? ms / 1000 : undefined)

// Converts hundredths of a tile to tiles
const toTiles = (hundredths?: number) => (typeof hundredths === 'number' ? hundredths / 100 : undefined)

// Maps the raw village value to a village id
const villageFromRaw = (raw?: string): VillageId =>
  raw === 'builderBase' ? 'builder-base' : 'home-village'

// Turns an item name into its image file name
const assetName = (name: string): string =>
  name
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/ /g, '_')
    .replace(/[.?]/g, '')

// Formats seconds as the two largest units, like 2d 4h
export function formatDuration(totalSeconds: number): string {
  if (!totalSeconds) return 'Instant'

  const units: [string, number][] = [['d', 86400], ['h', 3600], ['m', 60], ['s', 1]]
  const parts: string[] = []
  let remaining = totalSeconds

  for (const [label, size] of units) {
    const amount = Math.floor(remaining / size)
    if (amount > 0) {
      parts.push(`${amount}${label}`)
      remaining -= amount * size
    }
    if (parts.length === 2) break
  }

  return parts.join(' ')
}

// Builds stat rows and drops the ones with no value
const rowsOf = (pairs: [string, string | number | undefined][]): FieldRow[] =>
  pairs
    .filter((pair): pair is [string, string | number] => pair[1] !== undefined)
    .map(([label, value]) => ({ label, value }))

// Keeps the first item for each key, in the original order
function uniqueBy<T, K>(items: T[], keyOf: (item: T) => K): T[] {
  const seen = new Set<K>()
  return items.filter(item => {
    const key = keyOf(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

// Category ids that belong to the army pages
export const armyCategoryIds = [
  'troops',
  'seasonal-troops',
  'heroes',
  'hero-equipment',
  'guardians',
  'pets',
  'spells',
  'siege-machines',
] as const

// Category ids that belong to the structures pages
export const structureCategoryIds = [
  'army',
  'crafted',
  'defenses',
  'resources',
  'town-hall',
  'traps',
  'walls',
] as const

// Display names for every category id
const categoryLabels: Record<string, string> = {
  troops: 'Troops',
  heroes: 'Heroes',
  'hero-equipment': 'Hero Equipment',
  guardians: 'Guardians',
  'seasonal-troops': 'Seasonal Troops',
  pets: 'Pets',
  spells: 'Spells',
  'siege-machines': 'Siege Machines',
  army: 'Army',
  crafted: 'Crafted',
  defenses: 'Defenses',
  resources: 'Resources',
  'town-hall': 'Town Hall',
  traps: 'Traps',
  walls: 'Walls',
}

// Path of a category icon image
const icon = (id: string) => `/imgs/categories/${id}.webp`

// Creates a category with its icon
const cat = (id: string, label: string): Category => ({
  id,
  label,
  icon: icon(id),
})

// The three villages with their intro text and categories
export const villages: Village[] = [
  {
    id: 'home-village',
    name: 'Home Village',
    hallImage: '/imgs/halls/town-hall-1.webp',
    intro: 'Your journey begins here. The Home Village is the foundation of your Clash of Clans experience, where you build your base, train your army, defend your resources, and progress through Town Hall levels.',
    categories: [
      cat('town-hall', 'Town Hall'),
      cat('army', 'Army'),
      cat('crafted', 'Crafted'),
      cat('defenses', 'Defenses'),
      cat('resources', 'Resources'),
      cat('traps', 'Traps'),
      cat('walls', 'Walls'),
      cat('troops', 'Troops'),
      cat('spells', 'Spells'),
      cat('heroes', 'Heroes'),
      cat('hero-equipment', 'Hero Equipment'),
      cat('pets', 'Pets'),
    ],
  },
  {
    id: 'builder-base',
    name: 'Builder Base',
    hallImage: '/imgs/halls/builder-hall-1.webp',
    intro: 'Rebuild the boat in your Home Village and set sail for the Builder Base once you reach Town Hall 6. Develop a second village, discover new troops and defenses, and take on battles across two stages. At Builder Hall 6, you can unlock O.T.T.O as an additional Builder Base builder.',
    categories: [
      cat('town-hall', 'Builder Hall'),
      cat('army', 'Army'),
      cat('defenses', 'Defenses'),
      cat('resources', 'Resources'),
      cat('traps', 'Traps'),
      cat('walls', 'Walls'),
      cat('troops', 'Troops'),
      cat('heroes', 'Heroes'),
    ],
  },
  {
    id: 'clan-capital',
    name: 'Clan Capital',
    hallImage: '/imgs/halls/capital-hall.webp',
    intro: 'Build and battle together in the Clan Capital, a shared village where clan members contribute to expanding and upgrading the base. Available at Town Hall 6 for members of a Clan at XP Level 2 or higher, it introduces cooperative building and Clan Capital Raid Weekends.',
    categories: [
      cat('town-hall', 'Halls'),
      cat('army', 'Army'),
      cat('defenses', 'Defenses'),
      cat('traps', 'Traps'),
      cat('walls', 'Walls'),
      cat('troops', 'Troops'),
      cat('spells', 'Spells'),
    ],
  },
]

// Intro text for the ranks section
export const ranksIntro =
  'Track the competitive ranks of Clash of Clans. Participate in Ranked Battles, earn trophies, and work your way through the Ranked League system toward Legend League.'

// All ranked leagues from the data package
const rankedLeagues = rankedBattles().leagues().get()

// One league per group, skipping the first unranked one
export const leagues: League[] = uniqueBy(rankedLeagues.slice(1), league => league.leagueGroup)
  .map(({ id, leagueGroup, image }) => ({
    id,
    name: leagueGroup,
    image: `/${image}`,
  }))

// Image used when an item has no image of its own
const fallbackImage = (id: string) => `/imgs/entries/${id}.webp`

// Makes an image path start with a slash
const imagePath = (path?: unknown): string | undefined => {
  if (typeof path !== 'string' || !path) return undefined
  return path.startsWith('/') ? path : `/${path}`
}

// Returns a string, or the first string inside an object
const firstString = (value: unknown): string | undefined => {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') {
    return Object.values(value).find(
      (entry): entry is string => typeof entry === 'string'
    )
  }
  return undefined
}

// Turns a key like hitPoints into Hit Points
const formatLabel = (value: string): string =>
  value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())

// Flattens an object into label and value rows
function toRows(
  data: unknown,
  prefix = '',
  excluded: string[] = []
): FieldRow[] {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return []
  }

  const rows: FieldRow[] = []

  for (const [key, value] of Object.entries(data)) {
    if (excluded.includes(key)) continue

    const label = prefix
      ? `${prefix} ${formatLabel(key)}`
      : formatLabel(key)

    if (
      typeof value === 'string' ||
      typeof value === 'number'
    ) {
      rows.push({ label, value })
      continue
    }

    if (typeof value === 'boolean') {
      rows.push({
        label,
        value: value ? 'Yes' : 'No',
      })
      continue
    }

    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value)
    ) {
      rows.push(...toRows(value, label))
    }
  }

  return rows
}

// Calls one query method on the data package and returns its items
function getItems(
  provider: Record<string, any>,
  method: string
): RawItem[] {
  const query = provider[method]

  if (typeof query !== 'function') {
    console.warn(`clash-of-clans-data: missing method "${method}"`)
    return []
  }

  const value = query.call(provider)
  const result = typeof value?.get === 'function' ? value.get() : value

  if (Array.isArray(result)) {
    return result as RawItem[]
  }

  return result && typeof result === 'object' ? [result as RawItem] : []
}

// Gathers items from several methods without duplicates
function collectItems(
  provider: Record<string, any>,
  methods: string[]
): RawItem[] {
  const items = methods.flatMap(method =>
    getItems(provider, method)
  )

  return uniqueBy(items, item => item.id ?? item.name)
}

// Picks the best image path for a raw item
function getItemImage(item: RawItem): string {
  const firstLevel = item.levels?.[0]

  const image =
    firstString(firstLevel?.images?.normal) ??
    firstString(firstLevel?.images) ??
    firstString(item.images?.normal) ??
    firstString(item.images) ??
    firstString(item.image)

  return imagePath(image) ?? fallbackImage(
    item.id ?? 'unknown'
  )
}

// Converts raw levels into level stats with images
function mapLevels(levels: RawLevel[] = []): LevelStats[] {
  return levels.map(level => {
    const images = level.images
      ? Object.fromEntries(
          Object.entries(level.images)
            .filter((entry): entry is [string, string] =>
              typeof entry[1] === 'string'
            )
            .map(([key, value]) => [
              key,
              imagePath(value)!,
            ])
        )
      : undefined

    return {
      level: level.level ?? 1,
      stats: toRows(level, '', [
        'level',
        'images',
        'image',
      ]),
      image: images?.normal ??
        (images ? Object.values(images)[0] : undefined),
      images,
    }
  })
}

// Converts a raw package item into a game entry
function mapGameEntry(
  item: RawItem,
  villageId: string,
  categoryId: string
): GameEntry {
  const name = item.name ?? 'Unknown'
  const ctx = { villageId, categoryId, name }

  const levels = mapLevels(item.levels).map(level => {
    const image = getLevelImage(ctx, level.level)
    return image ? { ...level, image } : level
  })

  const firstLevel = item.levels?.[0]

  const requirementValue =
    firstLevel?.townHallRequired ??
    firstLevel?.builderHallRequired ??
    firstLevel?.capitalHallRequired

  return {
    id: item.id ?? item.name ?? 'unknown',
    name,
    villageId,
    categoryId,
    image: getEntryImage(ctx, levels[0]?.level) ?? getItemImage(item),
    description: item.description,
    requirement: typeof requirementValue === 'number'
      ? `Hall Level ${requirementValue}`
      : undefined,
    stats: levels[0]?.stats ?? toRows(item.stats),
    levels,
    details: toRows(item, '', [
      'id',
      'name',
      'description',
      'image',
      'images',
      'levels',
      'stats',
    ]),
  }
}

// Data package query objects for each village
const homeData = home()
const builderData = builder()
const capitalData = clanCapital()

// Which package methods fill each structure category
const structureSources: CategorySource[] = [
  {
    villageId: 'home-village',
    categoryId: 'buildings',
    provider: homeData,
    methods: [
      'armyBuildings',
      'resourceBuildings',
      'townHall',
      'otherBuildings',
    ],
  },
  {
    villageId: 'home-village',
    categoryId: 'defenses',
    provider: homeData,
    methods: ['defenses', 'craftedDefenses'],
  },
  {
    villageId: 'home-village',
    categoryId: 'traps',
    provider: homeData,
    methods: ['traps'],
  },
  {
    villageId: 'home-village',
    categoryId: 'walls',
    provider: homeData,
    methods: ['walls'],
  },
  {
    villageId: 'builder-base',
    categoryId: 'buildings',
    provider: builderData,
    methods: [
      'builderHall',
      'armyBuildings',
      'resourceBuildings',
      'otherBuildings',
    ],
  },
  {
    villageId: 'builder-base',
    categoryId: 'defenses',
    provider: builderData,
    methods: ['defenses'],
  },
  {
    villageId: 'builder-base',
    categoryId: 'traps',
    provider: builderData,
    methods: ['traps'],
  },
  {
    villageId: 'builder-base',
    categoryId: 'walls',
    provider: builderData,
    methods: ['walls'],
  },
  {
    villageId: 'clan-capital',
    categoryId: 'buildings',
    provider: capitalData,
    methods: [
      'capitalHall',
      'districtHall',
      'armyBuildings',
      'other',
      'forge',
    ],
  },
  {
    villageId: 'clan-capital',
    categoryId: 'defenses',
    provider: capitalData,
    methods: ['defenses'],
  },
  {
    villageId: 'clan-capital',
    categoryId: 'traps',
    provider: capitalData,
    methods: ['traps'],
  },
  {
    villageId: 'clan-capital',
    categoryId: 'walls',
    provider: capitalData,
    methods: ['walls'],
  },
]

// Image folder group for every structure, per village
const STRUCTURE_GROUPS: Record<string, Record<string, string[]>> = {
  'home-village': {
    '': ['town-hall'],
    'army-buildings': [
      'army-camp', 'barracks', 'blacksmith', 'bobs-hut', 'dark-barracks',
      'dark-spell-factory', 'helper-hut', 'hero-hall', 'laboratory',
      'pet-house', 'spell-factory', 'workshop',
    ],
    'crafted-defenses': [
      'air-bombs', 'bomb-hive', 'cake-a-pult', 'crusher-mortar', 'flame-spinner',
      'hero-bell', 'hero-hunter', 'hook-tower', 'hot-candle', 'lava-launcher',
      'light-beam', 'roaster',
    ],
    defenses: [
      'air-defense', 'air-sweeper', 'archer-tower', 'bomb-tower', 'builders-hut',
      'cannon', 'crafting-station', 'eagle-artillery', 'firespitter',
      'hidden-tesla', 'inferno-tower', 'monolith', 'mortar',
      'multi-archer-tower', 'multi-gear-tower', 'revenge-tower',
      'ricochet-cannon', 'scattershot', 'spell-tower', 'super-wizard-tower',
      'wizard-tower', 'x-bow',
    ],
    'resource-buildings': [
      'clan-castle', 'dark-elixir-drill', 'dark-elixir-storage',
      'elixir-collector', 'elixir-storage', 'gold-mine', 'gold-storage',
    ],
    traps: [
      'air-bomb', 'bomb', 'giant-bomb', 'giga-bomb', 'seeking-air-mine',
      'skeleton-trap', 'spring-trap', 'tornado-trap',
    ],
    walls: ['wall'],
  },
  'builder-base': {
    '': ['builder-hall'],
    'army-buildings': [
      'army-camp', 'battle-copter-altar', 'battle-machine-altar',
      'builder-barracks', 'healing-hut', 'reinforcement-camp', 'star-laboratory',
    ],
    defenses: [
      'air-bombs', 'archer-tower', 'cannon', 'crusher', 'double-cannon',
      'firecrackers', 'giant-cannon', 'guard-post', 'hidden-tesla',
      'lava-launcher', 'mega-tesla', 'multi-mortar', 'ottos-outpost',
      'roaster', 'x-bow',
    ],
    'resource-buildings': [
      'bob-control', 'elixir-collector', 'elixir-storage', 'gem-mine',
      'gold-mine', 'gold-storage',
    ],
    traps: ['mega-mine', 'mine', 'push-trap', 'spring-trap'],
    walls: ['wall'],
  },
  'clan-capital': {
    'army-buildings': ['army-camp', 'spell-storage'],
    'army-buildings/barracks': [
      'battle-ram-barracks', 'flying-fortress-yard', 'hog-raider-barracks',
      'inferno-dragon-barracks', 'mega-sparky-workshop', 'minion-barracks',
      'mountain-golem-quarry', 'power-pekka-barracks', 'raid-cart-barracks',
      'rocket-balloon-barracks', 'skeleton-barrel-barracks',
      'sneaky-archer-barracks', 'super-barbarian-barracks',
      'super-dragon-barracks', 'super-giant-barracks', 'super-miner-barracks',
      'super-wizard-barracks',
    ],
    'army-buildings/spell-factories': [
      'endless-haste-spell-factory', 'frost-spell-factory',
      'graveyard-spell-factory', 'heal-spell-factory', 'jump-spell-factory',
      'lightning-spell-factory', 'rage-spell-factory',
    ],
    defenses: [
      'air-bombs', 'air-defense', 'blast-bow', 'bomb-tower', 'cannon', 'crusher',
      'giant-cannon', 'goblin-thrower', 'hidden-mega-tesla', 'inferno-tower',
      'mini-minion-hive', 'multi-cannon', 'multi-mortar', 'raid-cart-post',
      'rapid-rockets', 'reflector', 'rocket-artillery', 'spear-thrower',
      'super-dragon-post', 'super-giant-post', 'super-wizard-tower',
    ],
    halls: ['capital-hall', 'district-hall'],
    traps: ['log-trap', 'mega-mine', 'mine', 'spear-trap', 'zap-trap'],
    walls: ['wall'],
  },
}

// Structure names whose image folder uses a different name
const STRUCTURE_ALIASES: Record<string, string> = {
  'builder-base/botos-shack': 'bob-control',
}

// Structures whose images sit directly in their folder
const FLAT_STRUCTURES = new Set(['home-village/wall'])

// Maps an image folder group to its category id
const GROUP_CATEGORIES: Record<string, string> = {
  '': 'town-hall',
  halls: 'town-hall',
  'army-buildings': 'army',
  'army-buildings/barracks': 'army',
  'army-buildings/spell-factories': 'army',
  'crafted-defenses': 'crafted',
  defenses: 'defenses',
  'resource-buildings': 'resources',
  traps: 'traps',
  walls: 'walls',
}

// Lookup tables from village and structure slug to image folder and category
const STRUCTURE_FOLDERS = new Map<string, string>()
const STRUCTURE_CATEGORY_BY_FOLDER = new Map<string, string>()
for (const [village, groups] of Object.entries(STRUCTURE_GROUPS)) {
  for (const [group, slugs] of Object.entries(groups)) {
    for (const folderSlug of slugs) {
      const key = `${village}/${folderSlug}`
      STRUCTURE_FOLDERS.set(key, [group, folderSlug].filter(Boolean).join('/'))
      STRUCTURE_CATEGORY_BY_FOLDER.set(key, GROUP_CATEGORIES[group])
    }
  }
}

// Turns a structure name into its folder slug
function structureSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Remembers structures already warned about so each logs once
const warnedStructures = new Set<string>()

// Finds the category id of a structure from its name
function structureCategoryFor(village: string, name: string): string | undefined {
  const raw = structureSlug(name)
  const id = STRUCTURE_ALIASES[`${village}/${raw}`] ?? raw
  return STRUCTURE_CATEGORY_BY_FOLDER.get(`${village}/${id}`)
}

// Builds the base image path of a structure
function structureBase(village: string, category: string, name: string): string {
  const raw = structureSlug(name)
  const id = STRUCTURE_ALIASES[`${village}/${raw}`] ?? raw
  const folder = STRUCTURE_FOLDERS.get(`${village}/${id}`)

  if (!folder) {
    const key = `${village}/${raw}`
    if (!warnedStructures.has(key)) {
      warnedStructures.add(key)
      console.warn(`structure images: no folder for "${name}" (${key})`)
    }
    return `/assets/structures/${village}/${category}/${raw}/normal`
  }

  const variant = FLAT_STRUCTURES.has(`${village}/${id}`) ? '' : '/normal'
  return `/assets/structures/${village}/${folder}${variant}`
}

// Returns the level image and the lower levels to fall back to, from a structure base path
function levelImagesFromBase(base: string, level: number) {
  const lower = Array.from(
    { length: Math.max(0, Math.min(level - 1, 8)) },
    (_, i) => `${base}/level-${level - 1 - i}.webp`
  )

  return {
    image: `${base}/level-${level}.webp`,
    imageFallbacks: level > 1 ? [...new Set([...lower, `${base}/level-1.webp`])] : [],
  }
}

// Returns a structure level image and fallbacks, working out the base path from the structure
function structureLevelImages(
  item: { village: string; category: string; name: string },
  level: number
) {
  return levelImagesFromBase(structureBase(item.village, item.category, item.name), level)
}

// Clan Capital structures built from the data package
export const gameEntries: GameEntry[] = uniqueBy(
  structureSources
  .filter(source => source.villageId === 'clan-capital')
  .flatMap(source =>
    collectItems(source.provider, source.methods).flatMap(item => {
      const category = structureCategoryFor(source.villageId, item.name ?? '')
      if (!category) return []

      const entry = mapGameEntry(item, source.villageId, category)
      const base = structureBase(entry.villageId, category, entry.name)

      return [
        {
          ...entry,
          image: levelImagesFromBase(base, entry.levels?.[0]?.level ?? 1).image,
          levels: entry.levels?.map(level => ({
            ...level,
            ...levelImagesFromBase(base, level.level),
          })),
        },
      ]
    })
  ),
  entry => `${entry.categoryId}/${entry.id}`
)

// The raw gamedata.json grouped by item kind
const dataset = rawData as unknown as Record<string, JsonItem[]>

// Describes which targets an item can attack
function toTargets(raw: JsonItem): string | undefined {
  const air = raw.is_air_targeting === true
  const ground = raw.is_ground_targeting === true
  if (air && ground) return 'Air & Ground'
  if (air) return 'Air'
  if (ground) return 'Ground'
  return undefined
}

// Converts a gamedata.json level into level info
function toLevelInfo(raw: JsonLevel, upgradeResource?: string): LevelInfo {
  const cost = raw.upgrade_cost ?? raw.build_cost
  const seconds = raw.upgrade_time ?? raw.build_time
  const isOre = cost !== null && typeof cost === 'object'

  return compact({
    level: raw.level,
    hitpoints: raw.hitpoints,
    damagePerSecond: raw.dps,
    damage: raw.damage,
    duration: raw.duration,
    radius: raw.radius,
    healOnActivation: raw.heal_on_activation,
    attackInterval: toSeconds(raw.attack_speed),
    attackRange: toTiles(raw.attack_range),
    townHallLevel: raw.required_townhall,
    laboratoryLevel: raw.required_lab_level,
    requiredBuildingLevel:
      raw.required_lab_level ??
      raw.required_hero_tavern_level ??
      raw.required_pet_house_level ??
      raw.required_blacksmith_level,
    upgradeCost: typeof cost === 'number' ? cost : undefined,
    upgradeResource: isOre ? 'Ore' : upgradeResource,
    upgradeTime: typeof seconds === 'number' ? formatDuration(seconds) : undefined,
    upgradeTimeSeconds: seconds,
    oreCost: isOre
      ? { shinyOre: cost.shiny_ore, glowyOre: cost.glowy_ore, starryOre: cost.starry_ore }
      : undefined,
  })
}

// Categories whose images are single files instead of folders
const FLAT_IMAGE_CATEGORIES = ['hero-equipment', 'spells']

// Builds the Clan Capital spell image file name
const capitalSpellFile = (name: string): string =>
  name
    .replace(/\s*spell$/i, '')
    .replace(/^healing$/i, 'Heal')
    .trim()
    .replace(/\s+/g, '_')

// Builds the icon and portrait paths of an army item
function armyImages(village: string, category: string, name: string): { image: string; portrait?: string } {
  const folder = category === 'seasonal-troops' ? 'troops' : category
  const base = `/assets/army/${village}/${folder}`

  if (village === 'clan-capital' && category === 'spells') return { image: `${base}/${capitalSpellFile(name)}.png` }

  const file = assetName(name)
  if (FLAT_IMAGE_CATEGORIES.includes(category)) return { image: `${base}/${file}.webp` }
  return { image: `${base}/${file}/icon.webp`, portrait: `${base}/${file}/portrait.webp` }
}

// Villages searched for a matching image when the main one is missing
const IMAGE_VILLAGES = ['home-village', 'clan-capital', 'builder-base']

// Lists other image paths to try if the main one fails
function alternateImages(village: string, category: string, name: string): string[] {
  const names = [name, name.replace(/s$/i, '')]
  const categories = category === 'siege-machines' || category === 'seasonal-troops' ? ['troops'] : [category]

  const own = armyImages(village, category, name).image

  return IMAGE_VILLAGES.flatMap(other =>
    categories.flatMap(cat =>
      names.map(candidate => armyImages(other, cat, candidate).image)
    )
  ).filter(path => path !== own)
}

// Structure category ids as a plain string list
const STRUCTURE_CATEGORIES: string[] = [...structureCategoryIds]

// Tells whether a category is a structure category
const isStructureCategory = (category: string) => STRUCTURE_CATEGORIES.includes(category)

// Main image path of an item
const itemImage = (village: VillageId, category: string, name: string): string => {
  if (isStructureCategory(category)) return structureLevelImages({ village, category, name }, 1).image
  return armyImages(village, category, name).image
}

// Converts a gamedata.json record into a game item
function toItem(raw: JsonItem, category: string, id: string): GameItem {
  const village = villageFromRaw(raw.village)
  const levels = (raw.levels ?? []).map(level => toLevelInfo(level, raw.upgrade_resource))

  return compact({
    id,
    name: raw.name,
    description: (raw.info ?? '').replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim(),
    village,
    category,
    image: itemImage(village, category, raw.name),
    upgradeResource: raw.upgrade_resource,
    productionBuilding: raw.production_building,
    productionBuildingLevel: raw.production_building_level,
    targets: toTargets(raw),
    housingSpace: raw.housing_space,
    attackInterval: toSeconds(raw.attack_speed),
    attackRange: toTiles(raw.attack_range),
    movementSpeed: toTiles(raw.movement_speed),
    wardenWeight: raw.warden_weight,
    healerWeight: raw.healer_weight,
    rarity: raw.rarity,
    hero: raw.hero,
    width: raw.width,
    type: raw.type,
    isSuperTroop: raw.super_troop ? true : undefined,
    isSeasonal: raw.is_seasonal ? true : undefined,
    isSquad: raw.squad ? true : undefined,
    maxLevel: levels.length ? Math.max(...levels.map(level => level.level)) : 0,
    levels,
  })
}

// Builds the full list of items from every list in gamedata.json
function buildCatalog(): GameItem[] {
  const seen = new Set<string>()
  const items: GameItem[] = []

  const add = (raw: JsonItem, initialCategory: string) => {
    const village = villageFromRaw(raw.village)
    const isStructure = ['buildings', 'defenses', 'traps', 'walls'].includes(initialCategory)
    const category = isStructure ? structureCategoryFor(village, raw.name) : initialCategory
    if (!category) return
    const base = slugify(raw.name)
    const key = `${village}/${category}/${base}`
    const id = seen.has(key) ? `${base}-${raw._id}` : base
    seen.add(key)
    items.push(toItem(raw, category, id))
  }

  for (const raw of dataset.troops ?? []) {
    add(raw, raw.production_building === 'Workshop' ? 'siege-machines' : raw.is_seasonal ? 'seasonal-troops' : 'troops')
  }
  for (const raw of dataset.heroes ?? []) add(raw, 'heroes')
  for (const raw of dataset.equipment ?? []) add(raw, 'hero-equipment')
  for (const raw of dataset.guardians ?? []) add(raw, 'guardians')
  for (const raw of dataset.pets ?? []) add(raw, 'pets')
  for (const raw of dataset.spells ?? []) add(raw, 'spells')
  for (const raw of dataset.traps ?? []) add(raw, 'traps')
  for (const raw of dataset.buildings ?? []) {
    add(raw, raw.type === 'Defense' ? 'defenses' : raw.type === 'Wall' ? 'walls' : 'buildings')
  }

  return items
}

// Every item built once at load time
const catalog = buildCatalog()

// Catalog items grouped by category, in catalog order
const catalogByCategory = new Map<string, GameItem[]>()
for (const item of catalog) {
  const list = catalogByCategory.get(item.category)
  if (list) list.push(item)
  else catalogByCategory.set(item.category, [item])
}

// All items in a category, optionally for one village
const itemsIn = (category: string, village?: VillageId): GameItem[] => {
  const items = catalogByCategory.get(category) ?? []
  return village ? items.filter(item => item.village === village) : items.slice()
}

// Finds one item by category, id and optional village
const findItem = (category: string, id: string, village?: VillageId): GameItem | undefined => {
  const wanted = slugify(id)
  return catalogByCategory
    .get(category)
    ?.find(item => item.id === wanted && (!village || item.village === village))
}

// Finds one level of an item
const levelOf = (item: GameItem | undefined, level: number): LevelInfo | undefined =>
  item?.levels.find(entry => entry.level === level)

// Troop lookups
export const getTroops = (village: VillageId) => itemsIn('troops', village)
export const getTroop = (id: string, village: VillageId) => findItem('troops', id, village)
export const getTroopLevel = (id: string, village: VillageId, level: number) =>
  levelOf(getTroop(id, village), level)

// Seasonal troop lookups
export const getSeasonalTroops = (village: VillageId) => itemsIn('seasonal-troops', village)

// Hero lookups
export const getHeroes = (village: VillageId) => itemsIn('heroes', village)
export const getHero = (id: string, village: VillageId) => findItem('heroes', id, village)
export const getHeroLevel = (id: string, village: VillageId, level: number) =>
  levelOf(getHero(id, village), level)

// Guardian lookups
export const getGuardians = (village: VillageId) => itemsIn('guardians', village)
export const getGuardian = (id: string, village: VillageId) => findItem('guardians', id, village)

// Spell lookups
export const getSpells = (village: VillageId) => itemsIn('spells', village)
export const getSpell = (id: string, village: VillageId) => findItem('spells', id, village)
export const getSpellLevel = (id: string, village: VillageId, level: number) =>
  levelOf(getSpell(id, village), level)

// Pet lookups
export const getPets = (village: VillageId) => itemsIn('pets', village)
export const getPet = (id: string, village: VillageId) => findItem('pets', id, village)

// Siege machine lookups
export const getSiegeMachines = (village: VillageId) => itemsIn('siege-machines', village)
export const getSiegeMachine = (id: string, village: VillageId) =>
  findItem('siege-machines', id, village)

// Hero equipment lookups, optionally for one hero
export const getHeroEquipment = (hero?: string) =>
  itemsIn('hero-equipment').filter(item => !hero || slugify(item.hero ?? '') === slugify(hero))
export const getEquipment = (id: string) => findItem('hero-equipment', id)

// Building, defense, trap and wall lookups
export const getBuildings = (village: VillageId) => itemsIn('buildings', village)
export const getBuilding = (id: string, village: VillageId) => findItem('buildings', id, village)
export const getDefenses = (village: VillageId) => itemsIn('defenses', village)
export const getDefense = (id: string, village: VillageId) => findItem('defenses', id, village)
export const getTraps = (village: VillageId) => itemsIn('traps', village)
export const getTrap = (id: string, village: VillageId) => findItem('traps', id, village)
export const getWalls = (village: VillageId) => itemsIn('walls', village)
export const getWall = (id: string, village: VillageId) => findItem('walls', id, village)

// Tells whether a category belongs to the army pages
const isArmyCategory = (id: string) => (armyCategoryIds as readonly string[]).includes(id)

// Village ids per category, built once from all entries
let villageIdsByCategory: Map<string, Set<string>> | undefined

// Builds the category to village ids index on first use
function categoryVillageIndex(): Map<string, Set<string>> {
  if (villageIdsByCategory) return villageIdsByCategory

  const index = new Map<string, Set<string>>()
  for (const entry of allEntries()) {
    const ids = index.get(entry.categoryId)
    if (ids) ids.add(entry.villageId)
    else index.set(entry.categoryId, new Set([entry.villageId]))
  }

  villageIdsByCategory = index
  return index
}

// Ids of the villages that have items in a category
const villagesWithItems = (category: string): string[] => {
  const ids = categoryVillageIndex().get(category)
  return villages.filter(village => ids !== undefined && ids.has(village.id)).map(village => village.id)
}

// Villages that have at least one army entry
export const armyVillages = (): Village[] =>
  villages.filter(village => armyEntries().some(entry => entry.villageId === village.id))

// Shows a value, or the current and max value like 10 / 20
const withMax = (current: number | undefined, max: number | undefined) =>
  current === undefined ? undefined : max !== undefined && max !== current ? `${format(current)} / ${format(max)}` : format(current)

// Builds the stat rows shown for one level of an item
function levelRows(item: GameItem, level: LevelInfo): FieldRow[] {
  const last = item.levels[item.levels.length - 1]
  const hall = item.village === 'builder-base' ? 'Builder Hall' : 'Town Hall'
  const buildingName = level.laboratoryLevel !== undefined ? 'Laboratory' : item.productionBuilding
  const oreRows: [string, string | number | undefined][] = level.oreCost
    ? [
        ['Shiny Ore', level.oreCost.shinyOre || undefined],
        ['Glowy Ore', level.oreCost.glowyOre || undefined],
        ['Starry Ore', level.oreCost.starryOre || undefined],
      ]
    : []

  return rowsOf([
    ['Hitpoints', level.hitpoints ? withMax(level.hitpoints, last?.hitpoints) : undefined],
    ['Damage per second', level.damagePerSecond ? withMax(level.damagePerSecond, last?.damagePerSecond) : undefined],
    ['Attack interval', level.attackInterval ? `${level.attackInterval}s` : undefined],
    ['Attack range', level.attackRange ? `${level.attackRange} tiles` : undefined],
    ['Damage', level.damage ? withMax(level.damage, last?.damage) : undefined],
    ['Duration', level.duration ? `${level.duration}s` : undefined],
    ['Radius', level.radius ? `${level.radius} tiles` : undefined],
    ['Heal on activation', level.healOnActivation ? level.healOnActivation : undefined],
    [hall, level.townHallLevel !== undefined ? `${item.village === 'builder-base' ? 'BH' : 'TH'} ${level.townHallLevel}` : undefined],
    [buildingName ?? 'Required building', level.requiredBuildingLevel !== undefined ? `Level ${level.requiredBuildingLevel}` : undefined],
    ['Cost', level.upgradeCost !== undefined ? `${format(level.upgradeCost)} ${level.upgradeResource ?? ''}`.trim() : undefined],
    ...oreRows,
    ['Time', level.upgradeTime],
  ])
}

// Remote image url used as a last fallback for an item
function remoteImage(item: GameItem): string[] {
  const categoryId = item.category === 'siege-machines' || item.category === 'seasonal-troops' ? 'troops' : item.category
  const url = getEntryImage({ villageId: item.village, categoryId, name: item.name })
  return url ? [url] : []
}

// Converts a game item into the entry shape the pages use
function toGameEntry(item: GameItem): GameEntry {
  const firstHall = item.levels[0]?.townHallLevel
  const structure = isStructureCategory(item.category)
  const imageBase = structure ? structureBase(item.village, item.category, item.name) : ''

  return {
    id: item.id,
    name: item.name,
    villageId: item.village,
    categoryId: item.category,
    ...(structure
      ? { image: item.image, imageFallbacks: [] }
      : {
          ...armyImages(item.village, item.category, item.name),
          imageFallbacks: [...alternateImages(item.village, item.category, item.name), ...remoteImage(item)],
        }),
    description: item.description,
    requirement:
      firstHall !== undefined ? `${item.village === 'builder-base' ? 'BH' : 'TH'} ${firstHall}` : undefined,
    levels: item.levels.map(level => ({
      level: level.level,
      stats: levelRows(item, level),
      ...(structure ? levelImagesFromBase(imageBase, level.level) : {}),
    })),
    details: rowsOf([
      ['Size', item.width ? `${item.width} × ${item.width}` : undefined],
      ['Housing space', item.housingSpace],
      ['Targets', item.targets],
      ['Attack interval', item.attackInterval !== undefined ? `${item.attackInterval}s` : undefined],
      ['Attack range', item.attackRange !== undefined ? `${item.attackRange} tiles` : undefined],
      ['Movement speed', item.movementSpeed !== undefined ? `${item.movementSpeed} tiles/s` : undefined],
      ['Warden weight', item.wardenWeight],
      ['Healer weight', item.healerWeight],
      ['Rarity', item.rarity],
      ['Hero', item.hero],
    ]),
  }
}

// Cached entry lists so they are only built once
let armyCache: GameEntry[] | undefined
let structureCache: GameEntry[] | undefined

// Structure entries from gamedata.json, built once
function structureEntries(): GameEntry[] {
  if (structureCache) return structureCache

  const seen = new Set<string>()
  structureCache = catalog
    .filter(item => isStructureCategory(item.category))
    .filter(item => {
      const key = `${item.village}/${item.category}/${item.name}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map(toGameEntry)

  return structureCache
}

// Army entries from gamedata.json plus Clan Capital troops and spells, built once
function armyEntries(): GameEntry[] {
  if (armyCache) return armyCache

  const seen = new Set<string>()
  armyCache = catalog
    .filter(item => isArmyCategory(item.category) && !item.isSuperTroop && !item.isSquad)
    .filter(item => {
      const key = `${item.village}/${item.category}/${item.name}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map(toGameEntry)

  const capitalSources: CategorySource[] = [
    { villageId: 'clan-capital', categoryId: 'troops', provider: capitalData, methods: ['troops'] },
    { villageId: 'clan-capital', categoryId: 'spells', provider: capitalData, methods: ['spells'] },
  ]

  armyCache.push(
    ...capitalSources.flatMap(source =>
      collectItems(source.provider, source.methods).map(item => {
        const entry = mapGameEntry(item, source.villageId, source.categoryId)
        return {
          ...entry,
          ...armyImages(entry.villageId, entry.categoryId, entry.name),
          imageFallbacks: alternateImages(entry.villageId, entry.categoryId, entry.name),
        }
      })
    )
  )

  return armyCache
}

// Cache for the combined entry list
let allEntriesCache: GameEntry[] | undefined

// Every entry on the site: army, structures and Clan Capital structures, built once
const allEntries = (): GameEntry[] => {
  if (!allEntriesCache) allEntriesCache = [...armyEntries(), ...structureEntries(), ...gameEntries]
  return allEntriesCache
}

// Builds the explore tiles for a list of category ids
export function buildExploreCategories(
  ids: readonly string[]
): ExploreCategory[] {
  return ids.map(id => ({
    id,
    label: categoryLabels[id] ?? id,
    villageIds: villagesWithItems(id),
  }))
}

// All entries that belong to the given categories
export function entriesInCategories(
  ids: readonly string[]
): GameEntry[] {
  const wanted = new Set<string>(ids)

  return allEntries().filter(entry =>
    wanted.has(entry.categoryId)
  )
}

// Page route a category lives on
export function categoryRoute(
  categoryId: string
): '/army' | '/structures' {
  return (armyCategoryIds as readonly string[]).includes(categoryId)
    ? '/army'
    : '/structures'
}