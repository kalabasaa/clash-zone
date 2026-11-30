import gamedata from './gamedata.json'

export type GuideFolder =
  | 'resources'
  | 'helpers'
  | 'decorations'
  | 'obstacles'
  | 'ranks'
  | 'leagues'
  | 'season-pass'
  | 'magic-items'
  | 'clan-wars'
  | 'clan-war-league'
  | 'raid-weekends'

export const guideImage = (folder: GuideFolder, file: string) => `/assets/guides/${folder}/${file}`

export type GuideEntry = {
  id: string
  name: string
  summary: string
  tag?: string
  details?: string[]
  image?: string
}

export type ReferenceCategory = {
  id: string
  title: string
  intro: string
  folder: GuideFolder
  entries: GuideEntry[]
  compact?: boolean
}

export type FeatureTopic = {
  id: string
  title: string
  folder: GuideFolder
  summary: string
  points: string[]
  note?: string
  illustration?: string
}

type JsonResource = { name: string }

type JsonHelperLevel = {
  level: number
  required_townhall?: number
  boost_multiplier?: number
}

type JsonHelper = {
  name: string
  info?: string
  upgrade_resource?: string
  levels?: JsonHelperLevel[]
  requires_gold_pass?: boolean
  required_townhall?: number
}

type JsonDecoration = {
  name: string
  village?: string
  pass_reward?: boolean
  not_in_shop?: boolean
  build_resource?: string
}

type JsonObstacle = {
  name: string
  village?: string
  clear_resource?: string
  loot_resource?: string
  loot_count?: number
}

type JsonMagicItem = {
  name: string
  info?: string
  type?: string
  max_inventory?: number
  gem_value?: number
  duration?: number
  boost_multiplier?: number
}

type JsonLeagueTier = {
  name: string
  league_tier: number
  group_size?: number
  battle_count?: number
  promote_percentage?: number | null
  demote_percentage?: number | null
  ranked_medals?: {
    maximum_per_week?: number
    placement_rewards?: { minimum_rank: number; medals: number }[]
  }
}

type JsonWarLeague = {
  name: string
  cwl_medals?: { first_place?: number }
  promotions?: number
  demotions?: number
  '15v15_only'?: boolean
}

type GameDataJson = {
  resources: JsonResource[]
  helpers: JsonHelper[]
  decorations: JsonDecoration[]
  obstacles: JsonObstacle[]
  magic_items: JsonMagicItem[]
  league_tiers: JsonLeagueTier[]
  war_leagues: JsonWarLeague[]
  [category: string]: unknown
}

const data = gamedata as unknown as GameDataJson

const KNOWN_IMAGES = new Set<string>([
  ...[
    'builder_elixir',
    'builder_gold',
    'capital_gold',
    'dark_elixir',
    'elixir',
    'gems',
    'glowy_ore',
    'gold',
    'league_medals',
    'ranked_medals',
    'shiny_ore',
    'sparky_stones',
    'starry_ore',
  ].map((n) => `resources/${n}.webp`),
  ...["alchemist", "builder's_apprentice", 'lab_assistant', 'prospector'].map((n) => `helpers/${n}.webp`),
  ...[
    'book_of_building',
    'book_of_everything',
    'book_of_fighting',
    'book_of_heroes',
    'book_of_spells',
    'builder_potion',
    'builder_star_jar',
    'clock_tower_potion',
    'hammer_of_building',
    'hammer_of_fighting',
    'hammer_of_heroes',
    'hammer_of_spells',
    'hero_potion',
    'pet_potion',
    'power_potion',
    'research_potion',
    'resource_potion',
    'rune_of_builder_elixir',
    'rune_of_builder_gold',
    'rune_of_dark_elixir',
    'rune_of_elixir',
    'rune_of_gold',
    'shovel_of_obstacles',
    'super_potion',
    'training_potion',
    'wall_ring',
  ].map((n) => `magic-items/${n}.webp`),
  ...[
    'skeleton_league_3',
    'barbarian_league_6',
    'archer_league_9',
    'wizard_league_12',
    'valkyrie_league_15',
    'witch_league_18',
    'golem_league_21',
    'pekka_league_24',
    'titan_league_27',
    'dragon_league_30',
    'electro_league_33',
    'legend_league',
  ].map((n) => `leagues/league-tier/${n}.png`),
  ...[
    'bronze_league_1',
    'silver_league_1',
    'gold_league_1',
    'crystal_league_1',
    'master_league_1',
    'champion_league_1',
    'titan_league_1',
    'legend_league',
  ].map((n) => `leagues/cwl/${n}.png`),
  'decorations/home-village/mighty_statue.webp',
  'decorations/home-village/builder_statue.webp',
  'decorations/builder-base/torch.webp',
  'obstacles/home-village/2012_clashmas_tree.webp',
  'obstacles/home-village/halloween_headstone.webp',
  'obstacles/home-village/shiny_ore_meteorite.webp',
  'obstacles/home-village/mysterious_object.webp',
  'obstacles/builder-base/glowy_lantern.webp',
])

const knownImage = (folder: GuideFolder, file: string): string | undefined =>
  KNOWN_IMAGES.has(`${folder}/${file}`) ? guideImage(folder, file) : undefined

const fileName = (name: string) => name.toLowerCase().replace(/\s+/g, '_')

const villageFolder = (village?: string) => (village === 'builderBase' ? 'builder-base' : 'home-village')

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[.'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const joinAnd = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const formatNumber = (value: number) => value.toLocaleString('en-US')

const numberRange = (values: (number | null | undefined)[]): string | undefined => {
  const numbers = values.filter((v): v is number => typeof v === 'number')
  if (numbers.length === 0) return undefined
  const min = Math.min(...numbers)
  const max = Math.max(...numbers)
  return min === max ? formatNumber(min) : `${formatNumber(min)} to ${formatNumber(max)}`
}

const formatDuration = (seconds: number): string => {
  if (seconds % 86400 === 0) {
    const days = seconds / 86400
    return days === 1 ? '1 day' : `${days} days`
  }
  if (seconds % 3600 === 0) {
    const hours = seconds / 3600
    return hours === 1 ? '1 hour' : `${hours} hours`
  }
  const minutes = Math.round(seconds / 60)
  return minutes === 1 ? '1 minute' : `${minutes} minutes`
}

const examples = (names: string[], count = 3) => {
  const unique = [...new Set(names)]
  return unique.length > 0 ? `Examples: ${unique.slice(0, count).join(', ')}` : undefined
}

const compact = <T>(items: (T | undefined)[]): T[] => items.filter((item): item is T => item !== undefined)

const orUndefined = (items: string[]): string[] | undefined => (items.length > 0 ? items : undefined)

const countOf = (n: number, singular: string, plural = `${singular}s`) => `${n} ${n === 1 ? singular : plural}`

const USAGE_NOUNS: Record<string, [string, string]> = {
  buildings: ['building', 'buildings'],
  troops: ['troop', 'troops'],
  spells: ['spell', 'spells'],
  heroes: ['hero', 'heroes'],
  pets: ['pet', 'pets'],
  guardians: ['guardian', 'guardians'],
  traps: ['trap', 'traps'],
  helpers: ['helper', 'helpers'],
  decorations: ['decoration', 'decorations'],
  obstacles: ['obstacle', 'obstacles'],
}

type UsageField = 'upgrade_resource' | 'build_resource' | 'clear_resource' | 'loot_resource'

const USAGE_FIELDS: UsageField[] = ['upgrade_resource', 'build_resource', 'clear_resource', 'loot_resource']

const USAGE_CATEGORIES = [
  'buildings',
  'troops',
  'spells',
  'heroes',
  'pets',
  'guardians',
  'traps',
  'helpers',
  'decorations',
  'obstacles',
]

const USAGE_VERBS: Record<UsageField, string> = {
  upgrade_resource: 'Upgrades',
  build_resource: 'Buys',
  clear_resource: 'Clears',
  loot_resource: 'Reward from',
}

type ResourceUsage = { field: UsageField; category: string; count: number }

const resourceUsage = (() => {
  const usage = new Map<string, ResourceUsage[]>()
  for (const category of USAGE_CATEGORIES) {
    const records = data[category]
    if (!Array.isArray(records)) continue
    for (const record of records as Record<string, unknown>[]) {
      for (const field of USAGE_FIELDS) {
        const resource = record[field]
        if (typeof resource !== 'string') continue
        const list = usage.get(resource) ?? []
        const existing = list.find((u) => u.field === field && u.category === category)
        if (existing) existing.count += 1
        else list.push({ field, category, count: 1 })
        usage.set(resource, list)
      }
    }
  }
  return usage
})()

const resourceEarnedFrom: Record<string, string | undefined> = {
  'League Medals': data.war_leagues.some((l) => l.cwl_medals) ? 'Clan War League placement' : undefined,
  'Ranked Medals': data.league_tiers.some((t) => t.ranked_medals) ? 'Ranked Battles leagues' : undefined,
}

const resourceFallbackSummary: Record<string, string> = {
  'Capital Gold': 'The shared currency clans use to build and upgrade the Clan Capital.',
}

const resourceSummary = (name: string, usage: ResourceUsage[]): string | undefined => {
  const spent = compact(
    USAGE_FIELDS.slice(0, 3).map((field) => {
      if (!usage.some((u) => u.field === field)) return undefined
      if (field === 'upgrade_resource') return 'upgrades'
      if (field === 'build_resource') return 'decorations'
      return 'clearing obstacles'
    }),
  )
  const sentences = compact([
    spent.length > 0 ? `Spent on ${joinAnd(spent)}.` : undefined,
    usage.some((u) => u.field === 'loot_resource') ? 'Rewarded by obstacles.' : undefined,
    resourceEarnedFrom[name] ? `Earned through ${resourceEarnedFrom[name]}.` : undefined,
  ])
  if (sentences.length > 0) return sentences.join(' ')
  return resourceFallbackSummary[name]
}

const resourceEntries: GuideEntry[] = (() => {
  const seen = new Set<string>()
  return data.resources.flatMap((resource) => {
    if (seen.has(resource.name)) return []
    seen.add(resource.name)
    const usage = resourceUsage.get(resource.name) ?? []
    const summary = resourceSummary(resource.name, usage)
    if (!summary) return []
    const id = slug(resource.name)
    return [
      {
        id,
        name: resource.name,
        summary,
        details: orUndefined(
          compact([
            ...usage.map((u) => `${USAGE_VERBS[u.field]} ${countOf(u.count, ...USAGE_NOUNS[u.category])}`),
            resourceEarnedFrom[resource.name] ? `Earned through ${resourceEarnedFrom[resource.name]}` : undefined,
          ]),
        ),
        image: knownImage('resources', `${fileName(resource.name)}.webp`),
      },
    ]
  })
})()

const helperEntries: GuideEntry[] = data.helpers.map((helper) => {
  const id = slug(helper.name)
  const levels = helper.levels ?? []
  const townHall = levels[0]?.required_townhall ?? helper.required_townhall
  const multipliers = levels.map((l) => l.boost_multiplier).filter((m): m is number => typeof m === 'number' && m > 0)
  const hasDescription = helper.info && helper.info !== helper.name
  const requirement = compact([
    helper.requires_gold_pass ? 'Requires the Gold Pass' : undefined,
    townHall ? `Unlocks at Town Hall ${townHall}` : undefined,
  ])
  return {
    id,
    name: helper.name,
    summary: hasDescription ? (helper.info as string) : `${requirement.join('. ') || 'Helper'}.`,
    details: orUndefined(
      compact([
        ...(hasDescription ? requirement : []),
        levels.length > 0 ? `Maximum level: ${levels[levels.length - 1].level}` : undefined,
        helper.upgrade_resource && levels.length > 0 ? `Upgrade resource: ${helper.upgrade_resource}` : undefined,
        multipliers.length > 0 ? `Boost multiplier: ${multipliers[0]}x to ${multipliers[multipliers.length - 1]}x` : undefined,
      ]),
    ),
    image: knownImage('helpers', `${fileName(helper.name)}.webp`),
  }
})

const decorationGroup = (
  id: string,
  name: string,
  tag: string,
  summary: (count: number) => string,
  items: JsonDecoration[],
): GuideEntry | undefined => {
  if (items.length === 0) return undefined
  const paidWith = new Map<string, number>()
  for (const item of items) {
    if (item.build_resource) paidWith.set(item.build_resource, (paidWith.get(item.build_resource) ?? 0) + 1)
  }
  const costs = [...paidWith.entries()].sort((a, b) => b[1] - a[1]).map(([resource, count]) => `${resource} (${count})`)
  return {
    id,
    name,
    tag,
    summary: summary(items.length),
    details: orUndefined(
      compact([
        examples(items.map((i) => i.name)),
        costs.length > 0 ? `Build cost paid in: ${costs.join(', ')}` : undefined,
      ]),
    ),
    image: items[0] ? knownImage('decorations', `${villageFolder(items[0].village)}/${fileName(items[0].name)}.webp`) : undefined,
  }
}

const decorationEntries: GuideEntry[] = data.decorations.map((decoration, i) => {
  const folder = villageFolder(decoration.village)
  return {
    id: `${folder}-${slug(decoration.name)}-${i}`,
    name: decoration.name,
    summary: '',
    image: guideImage('decorations', `${folder}/${fileName(decoration.name)}.webp`),
  }
})



const obstacleGroup = (
  id: string,
  name: string,
  tag: string,
  summary: (count: number) => string,
  items: JsonObstacle[],
  describeReward = false,
): GuideEntry | undefined => {
  if (items.length === 0) return undefined
  const rewards = items.filter((i) => i.loot_resource && i.loot_count)
  return {
    id,
    name,
    tag,
    summary: summary(items.length),
    details: orUndefined(
      compact([
        examples(items.map((i) => i.name)),
        describeReward && rewards.length > 0
          ? `Rewards: ${rewards.map((i) => `${i.name} gives ${formatNumber(i.loot_count as number)} ${i.loot_resource}`).join(', ')}`
          : undefined,
      ]),
    ),
    image: knownImage('obstacles', `${villageFolder(items[0].village)}/${fileName(items[0].name)}.webp`),
  }
}

const ORES = ['Shiny Ore', 'Glowy Ore', 'Starry Ore']

const isSpecialReward = (o: JsonObstacle) => ORES.includes(o.loot_resource ?? '') || o.loot_resource === 'Gems'

const clearedWith = (items: JsonObstacle[]) =>
  joinAnd([...new Set(compact(items.map((i) => i.clear_resource)))])

const obstacleEntries: GuideEntry[] = data.obstacles.map((obstacle, i) => {
  const folder = villageFolder(obstacle.village)
  return {
    id: `${folder}-${slug(obstacle.name)}-${i}`,
    name: obstacle.name,
    summary: '',
    image: guideImage('obstacles', `${folder}/${fileName(obstacle.name)}.webp`),
  }
})

const MAGIC_ITEM_TYPE_ORDER = ['book', 'hammer', 'potion', 'rune', 'other']

const magicItemSummary = (item: JsonMagicItem): string => {
  let text = item.info ?? ''
  text = item.duration
    ? text.replace(/<time>/g, formatDuration(item.duration))
    : text.replace(/\s*for <time>/g, '').replace(/<time>/g, '')
  text = item.boost_multiplier
    ? text.replace(/<multiplier>|<num>/g, String(item.boost_multiplier))
    : text.replace(/<multiplier>|<num>/g, '')
  return text.replace(/\s{2,}/g, ' ').trim()
}

const titleCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

const magicItemEntries: GuideEntry[] = [...data.magic_items]
  .sort((a, b) => MAGIC_ITEM_TYPE_ORDER.indexOf(a.type ?? 'other') - MAGIC_ITEM_TYPE_ORDER.indexOf(b.type ?? 'other'))
  .map((item) => ({
    id: slug(item.name),
    name: item.name,
    summary: magicItemSummary(item),
    image: knownImage('magic-items', `${fileName(item.name)}.webp`),
  }))

const TIER_SUFFIX = /\s+League\s+(\d+|III|II|I)$/

const rankEntries: GuideEntry[] = (() => {
  const groups = new Map<string, JsonLeagueTier[]>()
  for (const tier of data.league_tiers) {
    if (!TIER_SUFFIX.test(tier.name)) continue
    const group = tier.name.replace(TIER_SUFFIX, '')
    groups.set(group, [...(groups.get(group) ?? []), tier])
  }
  return [...groups.entries()].map(([name, tiers]) => {
    const labels = tiers.map((t) => (t.name.match(TIER_SUFFIX) as RegExpMatchArray)[1])
    const numeric = labels.every((l) => /^\d+$/.test(l))
    const id = slug(name)
    const topReward = tiers
      .flatMap((t) => t.ranked_medals?.placement_rewards ?? [])
      .reduce<number | undefined>((best, r) => (best === undefined || r.medals > best ? r.medals : best), undefined)
    const weeklyCap = numberRange(tiers.map((t) => t.ranked_medals?.maximum_per_week))
    const promote = numberRange(tiers.map((t) => t.promote_percentage))
    const demote = numberRange(tiers.map((t) => t.demote_percentage))
    return {
      id,
      name,
      summary: numeric ? `Leagues ${labels[0]} to ${labels[labels.length - 1]}.` : `League tiers ${joinAnd(labels)}.`,
      details: orUndefined(compact([
        numberRange(tiers.map((t) => t.battle_count)) ? `Battles: ${numberRange(tiers.map((t) => t.battle_count))}` : undefined,
        numberRange(tiers.map((t) => t.group_size)) ? `Group size: ${numberRange(tiers.map((t) => t.group_size))}` : undefined,
        promote ? `Promote percentage: ${promote}%` : undefined,
        demote ? `Demote percentage: ${demote}%` : undefined,
        weeklyCap ? `Weekly Ranked Medal cap: ${weeklyCap}` : undefined,
        topReward ? `Top placement reward: ${formatNumber(topReward)} Ranked Medals` : undefined,
      ])),
      image: knownImage(
        'leagues',
        numeric
          ? `league-tier/${fileName(name).replace(/\./g, '')}_league_${labels[labels.length - 1]}.png`
          : `league-tier/${fileName(name)}_league.png`,
      ),
    }
  })
})()

const WAR_TIER_SUFFIX = /\s+(III|II|I)$/

const warLeagueEntries: GuideEntry[] = (() => {
  const groups = new Map<string, JsonWarLeague[]>()
  for (const league of data.war_leagues) {
    const group = league.name.replace(WAR_TIER_SUFFIX, '')
    groups.set(group, [...(groups.get(group) ?? []), league])
  }
  return [...groups.entries()].map(([name, tiers]) => {
    const id = slug(name.replace(/\s+League$/, ''))
    const labels = tiers.map((t) => t.name.match(WAR_TIER_SUFFIX)?.[1]).filter((l): l is string => Boolean(l))
    const medals = numberRange(tiers.map((t) => t.cwl_medals?.first_place))
    const promotions = numberRange(tiers.map((t) => t.promotions))
    const demotions = numberRange(tiers.map((t) => t.demotions))
    return {
      id,
      name,
      summary: labels.length > 1 ? `Tiers ${joinAnd(labels)}.` : 'A single tier with no sub-divisions.',
      details: orUndefined(compact([
        medals ? `League Medals for first place: ${medals}` : undefined,
        promotions ? `Promotions: ${promotions}` : undefined,
        demotions ? `Demotions: ${demotions}` : undefined,
        tiers.every((t) => t['15v15_only']) ? '15 vs 15 wars only' : undefined,
      ])),
      image: knownImage(
        'leagues',
        labels.length > 1 ? `cwl/${fileName(id)}_league_1.png` : `cwl/${fileName(id)}_league.png`,
      ),
    }
  })
})()

const passRewardDecorations = data.decorations.filter((d) => d.pass_reward === true).length
const prospector = data.helpers.find((h) => h.requires_gold_pass)
const warLeaguePromotions = numberRange(data.war_leagues.map((l) => l.promotions))
const warLeagueDemotions = numberRange(data.war_leagues.map((l) => l.demotions))
const fifteenVsFifteen = [
  ...new Set(data.war_leagues.filter((l) => l['15v15_only']).map((l) => l.name.replace(WAR_TIER_SUFFIX, ''))),
]

export const guidesPageIntro = {
  title: 'Guides',
  subtitle: 'The systems behind the troops and buildings: resources, helpers, ranked play, and the big game features.',
  reference:
    'Quick look-ups for the things you run into all the time. Each entry is kept short so you can scan, not scroll.',
  features: 'The bigger systems, explained in plain terms. Informational only, so no timers or trackers here.',
}

export const referenceCategories: ReferenceCategory[] = [
  {
    id: 'resources',
    title: 'Resources',
    folder: 'resources',
    intro: 'Everything you collect, spend, and fight over.',
    entries: resourceEntries,
  },
  {
    id: 'helpers',
    title: 'Helpers',
    folder: 'helpers',
    intro: 'Assistants that take on one kind of job so your own time goes further.',
    entries: helperEntries,
  },
  {
    id: 'decorations',
    title: 'Decorations',
    folder: 'decorations',
    intro: 'Purely cosmetic. They make your village yours and never change how it plays.',
    entries: decorationEntries,
  },
  {
    id: 'obstacles',
    title: 'Obstacles',
    folder: 'obstacles',
    intro: 'Obstacles you can clear from your village. This list covers the special and seasonal ones in the game data.',
    entries: obstacleEntries,
  },
  {
    id: 'magic-items',
    title: 'Magic Items',
    folder: 'magic-items',
    intro:
      'Single-use boosts you keep in your inventory and use whenever they help most. They come from events, the Season Pass, and other rewards.',
    entries: magicItemEntries,
  },
  {
    id: 'ranks',
    title: 'Ranks',
    folder: 'ranks',
    compact: true,
    intro:
      'The Ranked Battles ladder. Each creature tier holds three leagues, and Legend sits at the very top in three tiers of its own.',
    entries: rankEntries,
  },
  {
    id: 'leagues',
    title: 'Leagues',
    folder: 'leagues',
    intro: 'The classic league names, used by Clan War League. Not the same thing as the Ranked Battles ladder above.',
    entries: warLeagueEntries,
  },
]

export const featureTopics: FeatureTopic[] = [
  {
    id: 'season-pass',
    title: 'Season Pass',
    folder: 'season-pass',
    summary:
      'A monthly progression track with rewards for playing. Everyone gets the free track, and the paid pass adds more on top. In the game it is shown as the Gold Pass.',
    points: compact([
      'Seasons last about a month, then reset with a new theme.',
      'Completing Season Challenges earns points that unlock rewards along the track.',
      'The paid pass adds extra rewards and perks for the duration of the season.',
      passRewardDecorations > 0
        ? `Many decorations are Season Pass rewards: ${passRewardDecorations} in the game data.`
        : undefined,
      prospector
        ? `The ${prospector.name} helper requires the Gold Pass${prospector.required_townhall ? ` and Town Hall ${prospector.required_townhall}` : ''}.`
        : undefined,
    ]),
    note: 'Perks and rewards change from season to season, so check the in-game season screen for the current list.',
  },
  {
    id: 'clan-wars',
    title: 'Clan Wars',
    folder: 'clan-wars',
    summary: 'Two clans face off in a head-to-head war. Both sides attack each other’s bases and the better result wins.',
    points: [
      'A war has a preparation day, then a battle day.',
      'Each member gets two attacks during the battle day.',
      'Stars decide the winner, and total destruction breaks ties.',
      'Winning clans earn bonus loot, and the whole clan gains experience.',
      'Use the preparation day to set up your war base and fill Clan Castle troops.',
    ],
  },
  {
    id: 'clan-war-league',
    title: 'Clan War League',
    folder: 'clan-war-league',
    summary:
      'A monthly team event. Your clan is placed in a group and plays a series of short wars against the other clans in it.',
    points: compact([
      'Groups have eight clans, and each clan fights every other one once.',
      'Each round is a single war, and members get one attack each.',
      'Only the chosen roster plays, so signing up your strongest members matters.',
      'Stars earned across the week decide the final standings.',
      'Finishing high earns League Medals and can move the clan up a league, while a weak finish can drop it.',
      warLeaguePromotions && warLeagueDemotions
        ? `Promotions range from ${warLeaguePromotions} and demotions from ${warLeagueDemotions}, depending on the league.`
        : undefined,
      fifteenVsFifteen.length > 0 ? `${joinAnd(fifteenVsFifteen)} wars are 15 vs 15 only.` : undefined,
    ]),
  },
  {
    id: 'raid-weekends',
    title: 'Raid Weekends',
    folder: 'raid-weekends',
    summary:
      'A weekly Clan Capital event where your clan raids other Capitals together to earn Capital Gold and rewards.',
    points: [
      'Raids run over a weekend, starting on Friday.',
      'Each member gets a limited number of attacks to spend on enemy Capital districts.',
      'Clearing districts earns Capital Gold, and your clan also gets raid rewards.',
      'Capital Gold goes straight into upgrading your Clan Capital.',
      'You unlock the Clan Capital at Town Hall 6, with a clan at XP Level 2 or higher.',
    ],
  },
]