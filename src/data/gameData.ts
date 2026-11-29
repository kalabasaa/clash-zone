export type Category = { id: string; label: string; icon: string }
export type Village = { id: string; name: string; hallImage: string; intro: string; categories: Category[] }
export type League = { id: string; name: string; image: string }

const icon = (id: string) => `/imgs/categories/${id}.webp`
const leagueArt = (id: string) => `/imgs/leagues/ranked/${id}.webp`

const cat = (id: string, label: string): Category => ({ id, label, icon: icon(id) })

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
      cat('buildings', 'Buildings'),
    ],
  },
]

export const ranksIntro =
  'Track the competitive ranks of Clash of Clans. Participate in Ranked Battles, earn trophies, and work your way through the Ranked League system toward Legend League.'


const rankedLeagues: { id: string; name: string }[] = [
  { id: 'skeleton', name: 'Skeleton' },
  { id: 'barbarian', name: 'Barbarian' },
  { id: 'archer', name: 'Archer' },
  { id: 'wizard', name: 'Wizard' },
  { id: 'valkyrie', name: 'Valkyrie' },
  { id: 'witch', name: 'Witch' },
  { id: 'golem', name: 'Golem' },
  { id: 'pekka', name: 'P.E.K.K.A' },
  { id: 'titan', name: 'Titan' },
  { id: 'dragon', name: 'Dragon' },
  { id: 'electro', name: 'Electro' },
  { id: 'legend', name: 'Legend' },
]

export const leagues: League[] = rankedLeagues.map(({ id, name }) => ({ id, name, image: leagueArt(id) }))


export type FieldRow = { label: string; value: string | number }


export type LevelStats = { level: number; stats: FieldRow[] }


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

const entryImage = (id: string) => `/imgs/entries/${id}.webp`

const entry = (
  id: string,
  name: string,
  villageId: string,
  categoryId: string,
  opts?: { description?: string; requirement?: string }
): GameEntry => ({
  id,
  name,
  villageId,
  categoryId,
  image: entryImage(id),
  ...opts,
})

export const gameEntries: GameEntry[] = [
  entry('barbarian', 'Barbarian', 'home-village', 'troops', {
    description: 'A basic melee troop with high hitpoints for his training cost.',
    requirement: 'Town Hall 1',
  }),
  entry('archer', 'Archer', 'home-village', 'troops', {
    description: 'A ranged troop that attacks from a distance.',
    requirement: 'Town Hall 1',
  }),
  entry('giant', 'Giant', 'home-village', 'troops', {
    description: 'A high-hitpoint troop that prioritizes defensive buildings.',
    requirement: 'Town Hall 3',
  }),
  entry('wizard', 'Wizard', 'home-village', 'troops', {
    description: 'A ranged troop that deals splash damage.',
    requirement: 'Town Hall 5',
  }),
  entry('dragon', 'Dragon', 'home-village', 'troops', {
    description: 'An aerial troop that attacks both ground and air targets.',
    requirement: 'Town Hall 7',
  }),

  entry('cannon', 'Cannon', 'home-village', 'defenses', {
    description: 'A basic defensive building that targets ground troops.',
    requirement: 'Town Hall 1',
  }),
  entry('archer-tower', 'Archer Tower', 'home-village', 'defenses', {
    description: 'A defensive building that targets both ground and air troops.',
    requirement: 'Town Hall 2',
  }),
  entry('inferno-tower', 'Inferno Tower', 'home-village', 'defenses', {
    description: 'A powerful single-target or multi-target defense.',
    requirement: 'Town Hall 7',
  }),
  entry('eagle-artillery', 'Eagle Artillery', 'home-village', 'defenses', {
    description: 'A long-range defense that fires at the attacker\'s troops.',
    requirement: 'Town Hall 9',
  }),

  entry('lightning-spell', 'Lightning Spell', 'home-village', 'spells', {
    description: 'Strikes a target area with bolts of lightning.',
    requirement: 'Town Hall 5',
  }),
  entry('healing-spell', 'Healing Spell', 'home-village', 'spells', {
    description: 'Heals friendly troops within its radius over time.',
    requirement: 'Town Hall 6',
  }),
  entry('rage-spell', 'Rage Spell', 'home-village', 'spells', {
    description: 'Increases the damage and movement speed of nearby troops.',
    requirement: 'Town Hall 7',
  }),

  entry('barbarian-king', 'Barbarian King', 'home-village', 'heroes', {
    description: 'The first hero available, stationed in a Barbarian camp.',
    requirement: 'Town Hall 7',
  }),
  entry('archer-queen', 'Archer Queen', 'home-village', 'heroes', {
    description: 'A ranged hero stationed in an Archer camp.',
    requirement: 'Town Hall 9',
  }),
  entry('grand-warden', 'Grand Warden', 'home-village', 'heroes', {
    description: 'A support hero that can grant an ability to nearby troops.',
    requirement: 'Town Hall 11',
  }),

  entry('giant-gauntlet', 'Giant Gauntlet', 'home-village', 'hero-equipment', {
    description: 'Equipment for the Barbarian King.',
  }),
  entry('frozen-arrow', 'Frozen Arrow', 'home-village', 'hero-equipment', {
    description: 'Equipment for the Archer Queen.',
  }),

  entry('lassi', 'L.A.S.S.I', 'home-village', 'pets', {
    description: 'A pet that boosts and assists its paired hero.',
  }),
  entry('electro-owl', 'Electro Owl', 'home-village', 'pets', {
    description: 'A pet that fires chain lightning at enemy troops.',
  }),

  entry('bomb', 'Bomb', 'home-village', 'traps', {
    description: 'A hidden trap that detonates when ground troops pass over it.',
    requirement: 'Town Hall 2',
  }),
  entry('air-bomb', 'Air Bomb', 'home-village', 'traps', {
    description: 'A hidden trap that targets air troops.',
    requirement: 'Town Hall 4',
  }),

  entry('walls', 'Walls', 'home-village', 'walls', {
    description: 'Defensive barriers that slow and redirect attacking troops.',
    requirement: 'Town Hall 1',
  }),

  entry('town-hall', 'Town Hall', 'home-village', 'buildings', {
    description: 'The heart of your village. Losing it ends the battle.',
  }),
  entry('gold-mine', 'Gold Mine', 'home-village', 'buildings', {
    description: 'Produces Gold over time.',
    requirement: 'Town Hall 1',
  }),
  entry('clan-castle', 'Clan Castle', 'home-village', 'buildings', {
    description: 'Houses troops donated by clanmates for defense.',
    requirement: 'Town Hall 2',
  }),

  entry('raged-barbarian', 'Raged Barbarian', 'builder-base', 'troops', {
    description: 'The Builder Base counterpart to the classic Barbarian.',
    requirement: 'Builder Hall 1',
  }),
  entry('sneaky-archer', 'Sneaky Archer', 'builder-base', 'troops', {
    description: 'A ranged troop that turns invisible briefly after deploying.',
    requirement: 'Builder Hall 2',
  }),
  entry('beta-minion', 'Beta Minion', 'builder-base', 'troops', {
    description: 'An aerial troop available in the Builder Base.',
    requirement: 'Builder Hall 3',
  }),

  entry('cannon-bb', 'Cannon', 'builder-base', 'defenses', {
    description: 'A basic Builder Base defense that targets ground troops.',
    requirement: 'Builder Hall 1',
  }),
  entry('firecrackers', 'Firecrackers', 'builder-base', 'defenses', {
    description: 'A defense that fires a burst of multiple projectiles.',
    requirement: 'Builder Hall 4',
  }),
  entry('crusher', 'Crusher', 'builder-base', 'defenses', {
    description: 'A slow, high-damage defense with splash damage.',
    requirement: 'Builder Hall 7',
  }),

  entry('battle-machine', 'Battle Machine', 'builder-base', 'heroes', {
    description: 'The hero unique to the Builder Base.',
    requirement: 'Builder Hall 5',
  }),

  entry('spring-trap', 'Spring Trap', 'builder-base', 'traps', {
    description: 'Launches troops that trigger it away from their target.',
    requirement: 'Builder Hall 3',
  }),

  entry('walls-bb', 'Walls', 'builder-base', 'walls', {
    description: 'Defensive barriers unique to the Builder Base.',
    requirement: 'Builder Hall 1',
  }),

  entry('builder-hall', 'Builder Hall', 'builder-base', 'buildings', {
    description: 'The heart of the Builder Base.',
  }),
  entry('otto-hut', 'O.T.T.O Hut', 'builder-base', 'buildings', {
    description: 'Houses O.T.T.O, your second permanent builder.',
    requirement: 'Builder Hall 6',
  }),

  entry('super-barbarian', 'Super Barbarian', 'clan-capital', 'troops', {
    description: 'A capital troop that hits harder than its village counterpart.',
  }),
  entry('battle-ram-cc', 'Battle Ram', 'clan-capital', 'troops', {
    description: 'A troop that charges into walls before releasing barbarians.',
  }),

  entry('ricochet-cannon', 'Ricochet Cannon', 'clan-capital', 'defenses', {
    description: 'A Clan Capital defense whose shots bounce between targets.',
  }),

  entry('revive-spell', 'Revive Spell', 'clan-capital', 'spells', {
    description: 'Revives a portion of fallen troops during a Capital raid.',
  }),

  entry('capital-hall', 'Capital Hall', 'clan-capital', 'buildings', {
    description: 'The central building of the Clan Capital.',
  }),
]


export type ExploreCategory = { id: string; label: string; villageIds: string[] }

export const armyCategoryIds = ['troops', 'heroes', 'hero-equipment', 'pets', 'spells', 'siege-machines'] as const
export const structureCategoryIds = ['buildings', 'defenses', 'traps', 'walls'] as const

const categoryLabels: Record<string, string> = {
  troops: 'Troops',
  heroes: 'Heroes',
  'hero-equipment': 'Hero Equipment',
  pets: 'Pets',
  spells: 'Spells',
  'siege-machines': 'Siege Machines',
  buildings: 'Buildings',
  defenses: 'Defenses',
  traps: 'Traps',
  walls: 'Walls',
}


const categoryVillageOverrides: Record<string, string[]> = {
  'siege-machines': ['home-village'],
}

export function buildExploreCategories(ids: readonly string[]): ExploreCategory[] {
  return ids.map((id) => ({
    id,
    label: categoryLabels[id] ?? id,
    villageIds:
      categoryVillageOverrides[id] ??
      villages.filter((v) => v.categories.some((c) => c.id === id)).map((v) => v.id),
  }))
}

export function entriesInCategories(ids: readonly string[]): GameEntry[] {
  const wanted = new Set<string>(ids)
  return gameEntries.filter((e) => wanted.has(e.categoryId))
}

export function categoryRoute(categoryId: string): '/army' | '/structures' {
  return (armyCategoryIds as readonly string[]).includes(categoryId) ? '/army' : '/structures'
}
