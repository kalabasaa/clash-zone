import { builder, clanCapital, home, rankedBattles, } from "clash-of-clans-data";

import { getEntryImage, getLevelImage } from '../helpers/imagePaths'
import rawData from './gamedata.json'

export type Category = {
  id: string
  label: string
  icon: string
}

export type Village = {
  id: string
  name: string
  hallImage: string
  intro: string
  categories: Category[]
}

export type League = {
  id: string
  name: string
  image: string
}

export type FieldRow = {
  label: string
  value: string | number
}

export type LevelStats = {
  level: number
  stats: FieldRow[]
  image?: string
  images?: Record<string, string>
}

export type GameEntry = {
  id: string
  name: string
  villageId: string
  categoryId: string
  image: string
  description?: string
  requirement?: string
  stats?: FieldRow[]
  levels?: LevelStats[]
  details?: FieldRow[]
}

export type ExploreCategory = {
  id: string
  label: string
  villageIds: string[]
}

const icon = (id: string) => `/imgs/categories/${id}.webp`

const cat = (id: string, label: string): Category => ({
  id,
  label,
  icon: icon(id),
})

export const villages: Village[] = [
  {
    id: 'home-village',
    name: 'Home Village',
    hallImage: '/imgs/halls/town-hall-1.webp',
    intro: 'Your journey begins here. The Home Village is the foundation of your Clash of Clans experience, where you build your base, train your army, defend your resources, and progress through Town Hall levels.',
    categories: [
      cat('defenses', 'Defenses'),
      cat('troops', 'Troops'),
      cat('spells', 'Spells'),
      cat('heroes', 'Heroes'),
      cat('hero-equipment', 'Hero Equipment'),
      cat('pets', 'Pets'),
      cat('traps', 'Traps'),
      cat('walls', 'Walls'),
      cat('buildings', 'Buildings'),
    ],
  },
  {
    id: 'builder-base',
    name: 'Builder Base',
    hallImage: '/imgs/halls/builder-hall-1.webp',
    intro: 'Rebuild the boat in your Home Village and set sail for the Builder Base once you reach Town Hall 6. Develop a second village, discover new troops and defenses, and take on battles across two stages. At Builder Hall 6, you can unlock O.T.T.O as an additional Builder Base builder.',
    categories: [
      cat('defenses', 'Defenses'),
      cat('troops', 'Troops'),
      cat('heroes', 'Heroes'),
      cat('traps', 'Traps'),
      cat('walls', 'Walls'),
      cat('buildings', 'Buildings'),
    ],
  },
  {
    id: 'clan-capital',
    name: 'Clan Capital',
    hallImage: '/imgs/halls/capital-hall.webp',
    intro: 'Build and battle together in the Clan Capital, a shared village where clan members contribute to expanding and upgrading the base. Available at Town Hall 6 for members of a Clan at XP Level 2 or higher, it introduces cooperative building and Clan Capital Raid Weekends.',
    categories: [
      cat('defenses', 'Defenses'),
      cat('troops', 'Troops'),
      cat('spells', 'Spells'),
      cat('traps', 'Traps'),
      cat('walls', 'Walls'),
      cat('buildings', 'Buildings'),
    ],
  },
]

export const ranksIntro =
  'Track the competitive ranks of Clash of Clans. Participate in Ranked Battles, earn trophies, and work your way through the Ranked League system toward Legend League.'

const rankedLeagues = rankedBattles().leagues().get()

export const leagues: League[] = rankedLeagues
  .slice(1)
  .filter((league, index, array) =>
    array.findIndex(
      item => item.leagueGroup === league.leagueGroup
    ) === index
  )
  .map(({ id, leagueGroup, image }) => ({
    id,
    name: leagueGroup,
    image: `/${image}`,
  }))

type RawItem = {
  id?: string
  name?: string
  description?: string
  image?: unknown
  images?: Record<string, unknown>
  levels?: RawLevel[]
  [key: string]: unknown
}

type RawLevel = {
  level?: number
  images?: Record<string, unknown>
  [key: string]: unknown
}

const fallbackImage = (id: string) => `/imgs/entries/${id}.webp`

const imagePath = (path?: unknown): string | undefined => {
  if (typeof path !== 'string' || !path) return undefined
  return path.startsWith('/') ? path : `/${path}`
}

const firstString = (value: unknown): string | undefined => {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') {
    return Object.values(value).find(
      (entry): entry is string => typeof entry === 'string'
    )
  }
  return undefined
}

const formatLabel = (value: string): string =>
  value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())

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

function collectItems(
  provider: Record<string, any>,
  methods: string[]
): RawItem[] {
  const items = methods.flatMap(method =>
    getItems(provider, method)
  )

  return items.filter((item, index, array) => {
    const id = item.id ?? item.name
    return array.findIndex(
      other => (other.id ?? other.name) === id
    ) === index
  })
}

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

const homeData = home()
const builderData = builder()
const capitalData = clanCapital()

type CategorySource = {
  villageId: string
  categoryId: string
  provider: Record<string, any>
  methods: string[]
}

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

export const armyCategoryIds = [
  'troops',
  'heroes',
  'hero-equipment',
  'guardians',
  'pets',
  'spells',
  'siege-machines',
] as const

export const structureCategoryIds = [
  'buildings',
  'defenses',
  'traps',
  'walls',
] as const

export const gameEntries: GameEntry[] = structureSources.flatMap(source =>
  collectItems(source.provider, source.methods).map(item =>
    mapGameEntry(
      item,
      source.villageId,
      source.categoryId
    )
  )
)

const categoryLabels: Record<string, string> = {
  troops: 'Troops',
  heroes: 'Heroes',
  'hero-equipment': 'Hero Equipment',
  guardians: 'Guardians',
  pets: 'Pets',
  spells: 'Spells',
  'siege-machines': 'Siege Machines',
  buildings: 'Buildings',
  defenses: 'Defenses',
  traps: 'Traps',
  walls: 'Walls',
}

export function buildExploreCategories(
  ids: readonly string[]
): ExploreCategory[] {
  return ids.map(id => ({
    id,
    label: categoryLabels[id] ?? id,
    villageIds: isArmyCategory(id)
      ? villagesWithItems(id)
      : villages
          .filter(village =>
            village.categories.some(category => category.id === id)
          )
          .map(village => village.id),
  }))
}

export function entriesInCategories(
  ids: readonly string[]
): GameEntry[] {
  const wanted = new Set<string>(ids)

  return [...armyEntries(), ...gameEntries].filter(entry =>
    wanted.has(entry.categoryId)
  )
}

export function categoryRoute(
  categoryId: string
): '/army' | '/structures' {
  return (armyCategoryIds as readonly string[]).includes(categoryId)
    ? '/army'
    : '/structures'
}

export type VillageId = 'home-village' | 'builder-base' | 'clan-capital'

export type OreCost = {
  shinyOre: number
  glowyOre: number
  starryOre: number
}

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

type JsonLevel = Record<string, any>

type JsonItem = {
  _id: number
  name: string
  info?: string
  village?: string
  levels?: JsonLevel[]
  [key: string]: any
}

const dataset = rawData as unknown as Record<string, JsonItem[]>

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const villageFromRaw = (raw?: string): VillageId =>
  raw === 'builderBase' ? 'builder-base' : 'home-village'

const compact = <T extends object>(value: T): T =>
  Object.fromEntries(
    Object.entries(value).filter(([, v]) => v !== undefined && v !== null)
  ) as T

const toSeconds = (ms?: number) => (typeof ms === 'number' ? ms / 1000 : undefined)
const toTiles = (hundredths?: number) => (typeof hundredths === 'number' ? hundredths / 100 : undefined)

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

function toTargets(raw: JsonItem): string | undefined {
  const air = raw.is_air_targeting === true
  const ground = raw.is_ground_targeting === true
  if (air && ground) return 'Air & Ground'
  if (air) return 'Air'
  if (ground) return 'Ground'
  return undefined
}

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

const itemImage = (village: VillageId, category: string, id: string): string => {
  const group = ['buildings', 'defenses', 'traps', 'walls'].includes(category) ? 'structures' : 'army'
  return `/assets/${group}/${village}/${category}/${id}.webp`
}

function toItem(raw: JsonItem, category: string, id: string): GameItem {
  const village = villageFromRaw(raw.village)
  const levels = (raw.levels ?? []).map(level => toLevelInfo(level, raw.upgrade_resource))

  return compact({
    id,
    name: raw.name,
    description: (raw.info ?? '').replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim(),
    village,
    category,
    image: itemImage(village, category, id),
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

function buildCatalog(): GameItem[] {
  const seen = new Set<string>()
  const items: GameItem[] = []

  const add = (raw: JsonItem, category: string) => {
    const village = villageFromRaw(raw.village)
    const base = slugify(raw.name)
    const key = `${village}/${category}/${base}`
    const id = seen.has(key) ? `${base}-${raw._id}` : base
    seen.add(key)
    items.push(toItem(raw, category, id))
  }

  for (const raw of dataset.troops ?? []) {
    add(raw, raw.production_building === 'Workshop' ? 'siege-machines' : 'troops')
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

const catalog = buildCatalog()

const itemsIn = (category: string, village?: VillageId): GameItem[] =>
  catalog.filter(item => item.category === category && (!village || item.village === village))

const findItem = (category: string, id: string, village?: VillageId): GameItem | undefined => {
  const wanted = slugify(id)
  return itemsIn(category, village).find(item => item.id === wanted)
}

const levelOf = (item: GameItem | undefined, level: number): LevelInfo | undefined =>
  item?.levels.find(entry => entry.level === level)

export const getTroops = (village: VillageId) => itemsIn('troops', village)
export const getTroop = (id: string, village: VillageId) => findItem('troops', id, village)
export const getTroopLevel = (id: string, village: VillageId, level: number) =>
  levelOf(getTroop(id, village), level)

export const getHeroes = (village: VillageId) => itemsIn('heroes', village)
export const getHero = (id: string, village: VillageId) => findItem('heroes', id, village)
export const getHeroLevel = (id: string, village: VillageId, level: number) =>
  levelOf(getHero(id, village), level)

export const getGuardians = (village: VillageId) => itemsIn('guardians', village)
export const getGuardian = (id: string, village: VillageId) => findItem('guardians', id, village)

export const getSpells = (village: VillageId) => itemsIn('spells', village)
export const getSpell = (id: string, village: VillageId) => findItem('spells', id, village)
export const getSpellLevel = (id: string, village: VillageId, level: number) =>
  levelOf(getSpell(id, village), level)

export const getPets = (village: VillageId) => itemsIn('pets', village)
export const getPet = (id: string, village: VillageId) => findItem('pets', id, village)

export const getSiegeMachines = (village: VillageId) => itemsIn('siege-machines', village)
export const getSiegeMachine = (id: string, village: VillageId) =>
  findItem('siege-machines', id, village)

export const getHeroEquipment = (hero?: string) =>
  itemsIn('hero-equipment').filter(item => !hero || slugify(item.hero ?? '') === slugify(hero))
export const getEquipment = (id: string) => findItem('hero-equipment', id)

export const getBuildings = (village: VillageId) => itemsIn('buildings', village)
export const getBuilding = (id: string, village: VillageId) => findItem('buildings', id, village)
export const getDefenses = (village: VillageId) => itemsIn('defenses', village)
export const getDefense = (id: string, village: VillageId) => findItem('defenses', id, village)
export const getTraps = (village: VillageId) => itemsIn('traps', village)
export const getTrap = (id: string, village: VillageId) => findItem('traps', id, village)
export const getWalls = (village: VillageId) => itemsIn('walls', village)
export const getWall = (id: string, village: VillageId) => findItem('walls', id, village)

const isArmyCategory = (id: string) => (armyCategoryIds as readonly string[]).includes(id)

const villagesWithItems = (category: string): string[] =>
  villages.filter(village => itemsIn(category, village.id as VillageId).length > 0).map(village => village.id)

export const armyVillages = (): Village[] =>
  villages.filter(village => armyCategoryIds.some(id => itemsIn(id, village.id as VillageId).length > 0))

const format = (value: number) => value.toLocaleString('en-US')

const withMax = (current: number | undefined, max: number | undefined) =>
  current === undefined ? undefined : max !== undefined && max !== current ? `${format(current)} / ${format(max)}` : format(current)

const rowsOf = (pairs: [string, string | number | undefined][]): FieldRow[] =>
  pairs
    .filter((pair): pair is [string, string | number] => pair[1] !== undefined)
    .map(([label, value]) => ({ label, value }))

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

function toGameEntry(item: GameItem): GameEntry {
  const firstHall = item.levels[0]?.townHallLevel

  return {
    id: item.id,
    name: item.name,
    villageId: item.village,
    categoryId: item.category,
    image: item.image,
    description: item.description,
    requirement:
      firstHall !== undefined ? `${item.village === 'builder-base' ? 'BH' : 'TH'} ${firstHall}` : undefined,
    stats: item.levels[0] ? levelRows(item, item.levels[0]) : [],
    levels: item.levels.map(level => ({ level: level.level, stats: levelRows(item, level) })),
    details: rowsOf([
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

let armyCache: GameEntry[] | undefined

function armyEntries(): GameEntry[] {
  if (armyCache) return armyCache

  const seen = new Set<string>()
  armyCache = catalog
    .filter(item => isArmyCategory(item.category) && !item.isSuperTroop && !item.isSeasonal && !item.isSquad)
    .filter(item => {
      const key = `${item.village}/${item.category}/${item.name}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map(toGameEntry)

  return armyCache
}