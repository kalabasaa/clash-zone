import gamedata from './gamedata.json'

// Folders under /assets/guides that hold images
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

// Builds the public URL for a guide image
export const guideImage = (folder: GuideFolder, file: string) => `/assets/guides/${folder}/${file}`

// One card shown in a reference section
export type GuideEntry = {
  id: string
  name: string
  summary: string
  image?: string
}

// One explainer block in the Game Features section
export type FeatureTopic = {
  id: string
  title: string
  folder: GuideFolder
  summary: string
  points: string[]
  note?: string
  illustration?: string
}

// Shapes of the records read from gamedata.json
type JsonResource = { name: string }

type JsonHelperLevel = {
  level: number
  required_townhall?: number
}

type JsonHelper = {
  name: string
  info?: string
  levels?: JsonHelperLevel[]
  requires_gold_pass?: boolean
  required_townhall?: number
}

type JsonDecoration = {
  name: string
  village?: string
  pass_reward?: boolean
}

type JsonObstacle = {
  name: string
  village?: string
}

type JsonMagicItem = {
  name: string
  info?: string
  type?: string
  duration?: number
  boost_multiplier?: number
}

type JsonLeagueTier = {
  name: string
}

type JsonWarLeague = {
  name: string
  cwl_medals?: { first_place?: number }
  promotions?: number
  demotions?: number
  '15v15_only'?: boolean
}

// The parts of gamedata.json this page uses
type GameDataJson = {
  resources: JsonResource[]
  helpers: JsonHelper[]
  decorations: JsonDecoration[]
  obstacles: JsonObstacle[]
  magic_items: JsonMagicItem[]
  league_tiers: (JsonLeagueTier & { ranked_medals?: unknown })[]
  war_leagues: JsonWarLeague[]
  [category: string]: unknown
}

// Typed copy of the raw game data
const data = gamedata as unknown as GameDataJson

// Resource image files that exist in /assets/guides/resources
const RESOURCE_IMAGES = new Set([
  'builder_elixir',
  'builder_gold',
  'capital_gold',
  'dark_elixir',
  'elixir',
  'gems',
  'glowy_ore',
  'gold',
  'shiny_ore',
  'starry_ore',
])

// Magic item image files that exist in /assets/guides/magic-items
const MAGIC_ITEM_IMAGES = new Set([
  'book-of-building',
  'book-of-everything',
  'book-of-fighting',
  'book-of-heroes',
  'book-of-spells',
  'builder-bite',
  'builder-potion',
  'builder-star-jar',
  'clan-castle-cake',
  'clock-tower-potion',
  'hammer-of-building',
  'hammer-of-fighting',
  'hammer-of-heroes',
  'hammer-of-spells',
  'hero-potion',
  'mighty-morsel',
  'pet-potion',
  'power-pancakes',
  'power-potion',
  'research-potion',
  'resource-potion',
  'rune-of-builder-elixir',
  'rune-of-builder-gold',
  'rune-of-dark-elixir',
  'rune-of-elixir',
  'rune-of-gold',
  'shovel-of-obstacles',
  'study-soup',
  'super-potion',
  'training-potion',
  'wall-ring',
])

// Splits a whitespace-separated list of file names into an array
const words = (list: string) => list.trim().split(/\s+/)

// Decoration image files per village, used to list every available image
const DECORATION_FILES: Record<string, string[]> = {
  'home-village': words(`
    abra-cada-brewer amber_hot_streak ancient_skull anniversary_fountain awesome_orb a_piece_of_birthday_cake
    baby_dragon_statue baby_ptah barbarian_fury barbarian_santa barbble_head beach_break bestest_ball
    blooming_beetroots bone_idol books_of_clash boom_box brawl's_star brawny_battleaxe bro_force
    bubble_boil_cauldron builder_bust builder_statue cactus_guy card_collector card_flipper celebration_cup
    champion's_flame cherry_bonsai chibi_archer clan_chief_2026 clashmas_sleigh clashy_carving clashy_crater
    clash_contest clockwork_choir clockwork_statue clumsy_wheelbarrow codys_callout coin_collector
    comeback_chief_2026 cornflower_bed cosmic_lantern cosy_coffin cowboy_skeleton cozy_clam cozy_sauna
    crab_at_home crafted_statue creator_fountain crop_crates crown_sword cuddly_chest cursed_tome cyber_hologram
    darkness_throne decision_dice decorated_dragon_statue dragon_fountain dragon_pinata dragon_statue
    dragon_totem dragon_trophy duck_bath eagle_monument electro_dragon_statue electro_skull emerald_hot_streak
    eternal_flame face_melter festival_lantern fiery_figure firework_fanboy flame_horse flexing_barbarian
    flowing_fountain football_camp foot_tribute fortune_printer fresh_chief_2026 friendly_clown frozen_stone
    frozen_wizard fury_figurine gargantuan_gauntlet gift_bag gingerbread_bakery goblin_barrel goblin_cart
    goblin_cellar goblin_chest goblin_dragon_statue goblin_explorer goblin_high_dive goblin_king_tribute
    goblin_pharaoh golden_boot golden_giant golden_hog golden_poet haaland_statue handsome_scroll harvest_helper
    heroic_chicken hog_pen hog_skull hog_sphinx hungry_hound hydra_headstone immortal_monument jailbroken_box
    jingle_bell jingle_maker juicy_tomatoes justice_crown kawaii_giant kingly_helmet league_hammer league_shield
    legend_trophy logmas_tree lone_chief_2026 looter_wagon loyal_chief_2026 lucky_anchor lucky_cat lucky_cookies
    lucky_shoe magic_show_statue manga_collection mech_bull medusas_masterpiece meteor_crown meteor_observer
    mighty_hero_statue mighty_statue money_in_the_bank_title monk_statue party_bench pirate_flag point_flag
    portal_staff pretty_portal pumpkin_scarecrow rally_flag razer_deco retired_anchor rocking_reindeer
    rumbling_goblins sacred_gate scratchy_stack shooting_range skeleton_sock sketch_summoner sleepy_king
    smoky_stove snake_shrine snowman snow_globe soda_stand sour_elixir_cauldron sour_elixir_fountain spooky_spa
    sports_ball_2026 statue_of_pekka stone_globe storied_statue sunflower_bed superstar_trophy super_statue
    surprise_wheel surprising_squad sweet_carrots tasty_corn teamwork_chief_2026 team_amethyst_vs_skeletons
    team_jade_vs_skeletons the_challenger_statue the_champion_statue the_contender_statue the_master_statue
    the_warrior_statue torch triumphant_trophy victory_milk violet_hot_streak war_chief_2026 weather_vane
    white_flag wish_lamp wizard_statue wizard_vendor woodcutters_pile world_finals_23_statue wwe_title
  `),
  'builder-base': words(`
    ancient_barbarian_statue archer_queen_statue battle_machine_statue bonfire festive_firecrackers
    master_builder's_return small_spruce_tree spruce_tree stone_path target torch
  `),
}

// Obstacle image files per village, used to list every available image
const OBSTACLE_FILES: Record<string, string[]> = {
  'home-village': words(`
    10th_anniversary_cake 11th_anniversary_cake 12th_anniversary_cake 13th_anniversary_cake
    14th_anniversary_cake 2012_clashmas_tree 2013_clashmas_tree 2014_clashmas_tree 2015_clashmas_tree
    2016_clashmas_tree 2017_clashmas_tree 2018_clashmas_tree 2019_clashmas_tree 2020_clashmas_tree
    2021_clashmas_tree 2022_clashmas_tree 2023_clashmas_tree 2024_clashmas_tree 2025_clashmas_tree
    5th_anniversary_cake 6th_anniversary_cake 7th_birthday_surprise 8th_anniversary_cake 9th_anniversary_cake
    bush curious_stump cursed_seedling deployable_area_marker fireworks_stash foothill fortune_tree
    friendly_flower gem_box ghost_post glowy_lantern glowy_ore_meteorite goblin_camp_fire halloween_cauldron
    halloween_headstone halloween_obstacle kumquat_tree loot_cart lucky_letterbox lucky_shrub money_in_the_bank
    mushroom mysterious_object present rabbit_lantern scary_pumpkin shiny_ore_meteorite sinister_sapling
    snake_sculpture spike-y_cactus spooky_tree starry_ore_meteorite stone tombstone tree trick_or_treat trunk
    vacant_tomb water witch's_hat
  `),
  'builder-base': words(`
    big_tree bush glowy_lantern grove large_pond large_root mushroom old_barbarian_statue overgrown_pond pond
    root small_root small_tree stone tall_grass tombstone tree tree_stump trunk
  `),
}

// Turns a name into its snake_case file name
const fileName = (name: string) => name.toLowerCase().replace(/\s+/g, '_')

// Maps a data village value to its image folder
const villageFolder = (village?: string) => (village === 'builderBase' ? 'builder-base' : 'home-village')

// Turns a name into a lowercase hyphenated id
const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[.'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

// Strips a name down to letters and digits for matching
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

// Makes a display name out of an image file name
const titleFromFile = (stem: string) =>
  stem
    .replace(/[_-]+/g, ' ')
    .replace(/(^|\s)\w/g, (c) => c.toUpperCase())

// Returns a resource image path only if the file exists
const resourceImage = (name: string): string | undefined =>
  RESOURCE_IMAGES.has(fileName(name)) ? guideImage('resources', `${fileName(name)}.webp`) : undefined

// Returns a magic item image path only if the file exists
const magicItemImage = (name: string): string | undefined =>
  MAGIC_ITEM_IMAGES.has(slug(name)) ? guideImage('magic-items', `${slug(name)}.webp`) : undefined

// Builds a card for every image file, using data names where they match
const assetEntries = (
  folder: 'decorations' | 'obstacles',
  files: Record<string, string[]>,
  records: { name: string; village?: string }[],
): GuideEntry[] =>
  Object.entries(files).flatMap(([village, stems]) => {
    const known = new Map(
      records.filter((r) => villageFolder(r.village) === village).map((r) => [normalize(r.name), r.name]),
    )
    return stems.map((stem) => ({
      id: `${village}-${stem}`,
      name: known.get(normalize(stem)) ?? titleFromFile(stem),
      summary: '',
      image: guideImage(folder, `${village}/${stem}.webp`),
    }))
  })

// Adds a value to the list stored under a key, creating the list if needed
const addToGroup = <V>(groups: Map<string, V[]>, key: string, value: V) => {
  const list = groups.get(key)
  if (list) list.push(value)
  else groups.set(key, [value])
}

// Joins a list as a, b and c
const joinAnd = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

// Formats a number with thousands separators
const formatNumber = (value: number) => value.toLocaleString('en-US')

// Formats the lowest to highest value of a list of numbers
const numberRange = (values: (number | null | undefined)[]): string | undefined => {
  const numbers = values.filter((v): v is number => typeof v === 'number')
  if (numbers.length === 0) return undefined
  const min = Math.min(...numbers)
  const max = Math.max(...numbers)
  return min === max ? formatNumber(min) : `${formatNumber(min)} to ${formatNumber(max)}`
}

// Formats seconds as days, hours or minutes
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

// Removes undefined items from a list
const compact = <T>(items: (T | undefined)[]): T[] => items.filter((item): item is T => item !== undefined)

// Data fields that say which resource something uses
type UsageField = 'upgrade_resource' | 'build_resource' | 'clear_resource' | 'loot_resource'

const USAGE_FIELDS: UsageField[] = ['upgrade_resource', 'build_resource', 'clear_resource', 'loot_resource']

// Data lists scanned to see where each resource is used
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

// How many records of a category use a resource in a given way
type ResourceUsage = { field: UsageField; category: string; count: number }

// Counts where each resource is spent or earned across the game data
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

// Extra earned-through text for medal-style resources
const resourceEarnedFrom: Record<string, string | undefined> = {
  'League Medals': data.war_leagues.some((l) => l.cwl_medals) ? 'Clan War League placement' : undefined,
  'Ranked Medals': data.league_tiers.some((t) => t.ranked_medals) ? 'Ranked Battles leagues' : undefined,
}

// Hand-written summaries for resources the data cannot describe
const resourceFallbackSummary: Record<string, string> = {
  'Capital Gold': 'The shared currency clans use to build and upgrade the Clan Capital.',
}

// Builds the short description for a resource card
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

// Resources that are not shown on the page
const HIDDEN_RESOURCES = new Set(['League Medals', 'Sparky Stones', 'Ranked Medals'])

// Cards for the Resources section
export const resourceEntries: GuideEntry[] = (() => {
  const seen = new Set<string>()
  return data.resources.flatMap((resource) => {
    if (HIDDEN_RESOURCES.has(resource.name) || seen.has(resource.name)) return []
    seen.add(resource.name)
    const summary = resourceSummary(resource.name, resourceUsage.get(resource.name) ?? [])
    if (!summary) return []
    return [
      {
        id: slug(resource.name),
        name: resource.name,
        summary,
        image: resourceImage(resource.name),
      },
    ]
  })
})()

// Cards for the Helpers section
export const helperEntries: GuideEntry[] = data.helpers.map((helper) => {
  const levels = helper.levels ?? []
  const townHall = levels[0]?.required_townhall ?? helper.required_townhall
  const hasDescription = helper.info && helper.info !== helper.name
  const requirement = compact([
    helper.requires_gold_pass ? 'Requires the Gold Pass' : undefined,
    townHall ? `Unlocks at Town Hall ${townHall}` : undefined,
  ])
  return {
    id: slug(helper.name),
    name: helper.name,
    summary: hasDescription ? (helper.info as string) : `${requirement.join('. ') || 'Helper'}.`,
    image: guideImage('helpers', `${slug(helper.name)}/normal.png`),
  }
})

// Cards for the Decorations section
export const decorationEntries: GuideEntry[] = assetEntries('decorations', DECORATION_FILES, data.decorations)

// Cards for the Obstacles section
export const obstacleEntries: GuideEntry[] = assetEntries('obstacles', OBSTACLE_FILES, data.obstacles)

// Display order of magic items by type
const MAGIC_ITEM_TYPE_ORDER = ['book', 'hammer', 'potion', 'rune', 'other']

// Fills in the time and multiplier placeholders of a magic item description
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

// Cards for the Magic Items section
export const magicItemEntries: GuideEntry[] = [...data.magic_items]
  .sort((a, b) => MAGIC_ITEM_TYPE_ORDER.indexOf(a.type ?? 'other') - MAGIC_ITEM_TYPE_ORDER.indexOf(b.type ?? 'other'))
  .map((item) => ({
    id: slug(item.name),
    name: item.name,
    summary: magicItemSummary(item),
    image: magicItemImage(item.name),
  }))

// Matches the League number ending of a ranked league name
const TIER_SUFFIX = /\s+League\s+(\d+|III|II|I)$/

// Cards for the Ranks section
export const rankEntries: GuideEntry[] = (() => {
  const groups = new Map<string, JsonLeagueTier[]>()
  for (const tier of data.league_tiers) {
    if (!TIER_SUFFIX.test(tier.name)) continue
    const group = tier.name.replace(TIER_SUFFIX, '')
    addToGroup(groups, group, tier)
  }
  return [...groups.entries()].map(([name, tiers]) => {
    const labels = tiers.map((t) => (t.name.match(TIER_SUFFIX) as RegExpMatchArray)[1])
    const numeric = labels.every((l) => /^\d+$/.test(l))
    return {
      id: slug(name),
      name,
      summary: numeric ? `Leagues ${labels[0]} to ${labels[labels.length - 1]}.` : `League tiers ${joinAnd(labels)}.`,
      image: guideImage(
        'leagues',
        numeric
          ? `league-tier/${fileName(name).replace(/\./g, '')}_league_${labels[labels.length - 1]}.png`
          : `league-tier/${fileName(name)}_league.png`,
      ),
    }
  })
})()

// Matches the I, II or III ending of a war league name
const WAR_TIER_SUFFIX = /\s+(III|II|I)$/

// Cards for the Clan War Leagues section
export const warLeagueEntries: GuideEntry[] = (() => {
  const groups = new Map<string, JsonWarLeague[]>()
  for (const league of data.war_leagues) {
    const group = league.name.replace(WAR_TIER_SUFFIX, '')
    addToGroup(groups, group, league)
  }
  return [...groups.entries()].map(([name, tiers]) => {
    const id = slug(name.replace(/\s+League$/, ''))
    const labels = tiers.map((t) => t.name.match(WAR_TIER_SUFFIX)?.[1]).filter((l): l is string => Boolean(l))
    return {
      id,
      name,
      summary: labels.length > 1 ? `Tiers ${joinAnd(labels)}.` : 'A single tier with no sub-divisions.',
      image: guideImage(
        'leagues',
        labels.length > 1 ? `cwl/${fileName(id)}_league_1.png` : `cwl/${fileName(id)}_league.png`,
      ),
    }
  })
})()

// Matches a roman or number tier ending on a league name
const LEAGUE_SUFFIX = /\s+(III|II|IV|I|V|\d+)$/

// Returns the first list found under any of the given data keys
const findList = (keys: string[]): { name: string }[] => {
  for (const key of keys) {
    const list = data[key]
    if (Array.isArray(list)) return list as { name: string }[]
  }
  return []
}

// Groups league tiers into one card per league
const groupedLeagueEntries = (list: { name: string }[], folder: string): GuideEntry[] => {
  const groups = new Map<string, string[]>()
  for (const { name } of list) {
    const group = name.replace(LEAGUE_SUFFIX, '')
    const label = name.match(LEAGUE_SUFFIX)?.[1]
    const labels = groups.get(group) ?? []
    if (label) labels.push(label)
    groups.set(group, labels)
  }
  return [...groups.entries()].map(([name, labels]) => ({
    id: slug(name),
    name,
    summary: labels.length > 1 ? `Tiers ${joinAnd(labels)}.` : 'A single tier with no sub-divisions.',
    image: guideImage('leagues', `${folder}/${fileName(name)}${labels.length > 1 ? '_1' : ''}.png`),
  }))
}

// Cards for the Builder Base Leagues section
export const builderLeagueEntries: GuideEntry[] = groupedLeagueEntries(
  findList(['builder_leagues', 'builder_base_leagues', 'builder_league_tiers']),
  'builder-base',
)

// Cards for the Capital Leagues section
export const capitalLeagueEntries: GuideEntry[] = groupedLeagueEntries(
  findList(['capital_leagues', 'clan_capital_leagues']),
  'capital-leagues',
)

// Facts pulled from the data for the feature explainers
const passRewardDecorations = data.decorations.filter((d) => d.pass_reward === true).length
const prospector = data.helpers.find((h) => h.requires_gold_pass)
const warLeaguePromotions = numberRange(data.war_leagues.map((l) => l.promotions))
const warLeagueDemotions = numberRange(data.war_leagues.map((l) => l.demotions))
const fifteenVsFifteen = [
  ...new Set(data.war_leagues.filter((l) => l['15v15_only']).map((l) => l.name.replace(WAR_TIER_SUFFIX, ''))),
]

// Page title and intro texts
export const guidesPageIntro = {
  title: 'Guides',
  subtitle: 'The systems behind the troops and buildings: resources, helpers, ranked play, and the big game features.',
  reference:
    'Quick look-ups for the things you run into all the time. Each entry is kept short so you can scan, not scroll.',
  features: 'The bigger systems, explained in plain terms. Informational only, so no timers or trackers here.',
}

// Intro text for each reference section
export const referenceIntros = {
  resources: 'Everything you collect, spend, and fight over.',
  helpers: 'Assistants that take on one kind of job so your own time goes further.',
  decorations: 'Purely cosmetic. They make your village yours and never change how it plays.',
  obstacles: 'Obstacles you can clear from your village. This list covers the special and seasonal ones in the game data.',
  magicItems:
    'Single-use boosts you keep in your inventory and use whenever they help most. They come from events, the Season Pass, and other rewards.',
  ranks:
    'The Ranked Battles ladder. Each creature tier holds three leagues, and Legend sits at the very top in three tiers of its own.',
  leagues:
    'The leagues Clan War League groups are placed in. Not the same thing as the Ranked Battles ladder above.',
  builderLeagues: 'The trophy leagues of the Builder Base.',
  capitalLeagues: 'The leagues your clan climbs through in the Clan Capital.',
}

// Content for the Game Features blocks
export const featureTopics: FeatureTopic[] = [
  {
    id: 'season-pass',
    title: 'Season Pass',
    folder: 'season-pass',
    illustration: guideImage('season-pass', 'gold_pass.webp'),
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
    illustration: guideImage('season-pass', 'clan_war.webp'),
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
    illustration: guideImage('season-pass', 'clan_war_league.webp'),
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
    illustration: guideImage('season-pass', 'raid_weekends.webp'),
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