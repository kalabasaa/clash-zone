import { describe, expect, it } from 'vitest'

import {
  armyCategoryIds,
  armyVillages,
  buildExploreCategories,
  categoryRoute,
  entriesInCategories,
  formatDuration,
  gameEntries,
  getEquipment,
  getHeroEquipment,
  getHeroLevel,
  getHeroes,
  getSeasonalTroops,
  getSpellLevel,
  getSpells,
  getTroop,
  getTroopLevel,
  getTroops,
  leagues,
  ranksIntro,
  structureCategoryIds,
  villages,
} from './gameData'

const ARMY_IDS: readonly string[] = armyCategoryIds
const STRUCTURE_IDS: readonly string[] = structureCategoryIds
const ALL_CATEGORY_IDS: readonly string[] = [...ARMY_IDS, ...STRUCTURE_IDS]
const VILLAGE_IDS = ['home-village', 'builder-base', 'clan-capital']

const allEntries = entriesInCategories(ALL_CATEGORY_IDS)

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '')

describe('villages', () => {
  it('lists the three villages in order', () => {
    expect(villages.map(village => village.id)).toEqual(VILLAGE_IDS)
  })

  it('gives every village a name, hall image, intro and categories', () => {
    for (const village of villages) {
      expect(village.name.length).toBeGreaterThan(0)
      expect(village.hallImage).toMatch(/^\/imgs\/halls\//)
      expect(village.intro.length).toBeGreaterThan(0)
      expect(village.categories.length).toBeGreaterThan(0)
    }
  })

  it('uses unique category ids with matching icons inside each village', () => {
    for (const village of villages) {
      const ids = village.categories.map(category => category.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const category of village.categories) {
        expect(category.label.length).toBeGreaterThan(0)
        expect(category.icon).toBe(`/imgs/categories/${category.id}.webp`)
      }
    }
  })
})

describe('ranked leagues', () => {
  it('has an intro text', () => {
    expect(ranksIntro.length).toBeGreaterThan(0)
  })

  it('lists leagues with unique names and image paths', () => {
    expect(leagues.length).toBeGreaterThan(0)
    const names = leagues.map(league => league.name)
    expect(new Set(names).size).toBe(names.length)
    for (const league of leagues) {
      expect(league.id.length).toBeGreaterThan(0)
      expect(league.name.length).toBeGreaterThan(0)
      expect(league.image).toMatch(/^\//)
    }
  })
})

describe('category ids and routes', () => {
  it('keeps army and structure categories separate and free of duplicates', () => {
    expect(new Set(ARMY_IDS).size).toBe(ARMY_IDS.length)
    expect(new Set(STRUCTURE_IDS).size).toBe(STRUCTURE_IDS.length)
    for (const id of ARMY_IDS) expect(STRUCTURE_IDS.includes(id)).toBe(false)
  })

  it('routes army categories to /army and everything else to /structures', () => {
    for (const id of ARMY_IDS) expect(categoryRoute(id)).toBe('/army')
    for (const id of STRUCTURE_IDS) expect(categoryRoute(id)).toBe('/structures')
    expect(categoryRoute('not-a-category')).toBe('/structures')
  })
})

describe('entries', () => {
  it('has army and structure entries', () => {
    expect(entriesInCategories(ARMY_IDS).length).toBeGreaterThan(0)
    expect(entriesInCategories(STRUCTURE_IDS).length).toBeGreaterThan(0)
  })

  it('gives every entry the basic fields', () => {
    for (const entry of allEntries) {
      expect(entry.id.length).toBeGreaterThan(0)
      expect(entry.name.length).toBeGreaterThan(0)
      expect(VILLAGE_IDS.includes(entry.villageId)).toBe(true)
      expect(ALL_CATEGORY_IDS.includes(entry.categoryId)).toBe(true)
      expect(typeof entry.image).toBe('string')
      expect(entry.image.length).toBeGreaterThan(0)
    }
  })

  it('does not repeat an id inside the same village and category', () => {
    const keys = allEntries.map(entry => `${entry.villageId}/${entry.categoryId}/${entry.id}`)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('uses army image folders for army entries and structure folders for structures', () => {
    for (const entry of entriesInCategories(ARMY_IDS)) {
      expect(entry.image).toMatch(/^\/assets\/army\//)
    }
    for (const entry of entriesInCategories(STRUCTURE_IDS)) {
      expect(entry.image).toMatch(/^\/assets\/structures\//)
    }
  })

  it('gives every level a positive whole number and well formed stat rows', () => {
    for (const entry of allEntries) {
      for (const level of entry.levels ?? []) {
        expect(Number.isInteger(level.level)).toBe(true)
        expect(level.level).toBeGreaterThan(0)
        for (const row of level.stats) {
          expect(row.label.length).toBeGreaterThan(0)
          expect(['string', 'number'].includes(typeof row.value)).toBe(true)
        }
      }
      for (const row of [...(entry.stats ?? []), ...(entry.details ?? [])]) {
        expect(row.label.length).toBeGreaterThan(0)
        expect(['string', 'number'].includes(typeof row.value)).toBe(true)
      }
    }
  })

  it('gives structure levels a level image and a list of fallbacks', () => {
    for (const entry of entriesInCategories(STRUCTURE_IDS)) {
      for (const level of entry.levels ?? []) {
        expect(level.image).toMatch(/\/level-\d+\.webp$/)
        expect(Array.isArray(level.imageFallbacks)).toBe(true)
      }
    }
  })
})

describe('Clan Capital structures (gameEntries)', () => {
  it('only contains Clan Capital structure entries', () => {
    expect(gameEntries.length).toBeGreaterThan(0)
    for (const entry of gameEntries) {
      expect(entry.villageId).toBe('clan-capital')
      expect(STRUCTURE_IDS.includes(entry.categoryId)).toBe(true)
      expect(entry.image).toMatch(/^\/assets\/structures\/clan-capital\//)
    }
  })

  it('has no duplicate id inside a category', () => {
    const keys = gameEntries.map(entry => `${entry.categoryId}/${entry.id}`)
    expect(new Set(keys).size).toBe(keys.length)
  })
})

describe('entriesInCategories', () => {
  it('returns nothing for no categories or unknown categories', () => {
    expect(entriesInCategories([])).toHaveLength(0)
    expect(entriesInCategories(['not-a-category'])).toHaveLength(0)
  })

  it('returns only the requested categories', () => {
    for (const id of ALL_CATEGORY_IDS) {
      for (const entry of entriesInCategories([id])) expect(entry.categoryId).toBe(id)
    }
  })

  it('adds up across categories and keeps one overall order', () => {
    const perCategory = ALL_CATEGORY_IDS.reduce((total, id) => total + entriesInCategories([id]).length, 0)
    expect(allEntries).toHaveLength(perCategory)

    const subset = entriesInCategories(['walls', 'troops', 'town-hall'])
    expect(subset).toEqual(allEntries.filter(entry => ['walls', 'troops', 'town-hall'].includes(entry.categoryId)))
  })

  it('returns a new array on every call', () => {
    expect(entriesInCategories(['troops'])).not.toBe(entriesInCategories(['troops']))
  })
})

describe('explore categories', () => {
  it('returns one tile per id, in the same order', () => {
    expect(buildExploreCategories(ALL_CATEGORY_IDS).map(category => category.id)).toEqual([...ALL_CATEGORY_IDS])
    expect(buildExploreCategories([])).toEqual([])
  })

  it('lists exactly the villages that have entries, in village order', () => {
    for (const category of buildExploreCategories(ALL_CATEGORY_IDS)) {
      expect(category.label.length).toBeGreaterThan(0)
      const expected = villages
        .filter(village =>
          allEntries.some(entry => entry.villageId === village.id && entry.categoryId === category.id)
        )
        .map(village => village.id)
      expect(category.villageIds).toEqual(expected)
    }
  })

  it('falls back to the id as label and no villages for an unknown category', () => {
    expect(buildExploreCategories(['not-a-category'])).toEqual([
      { id: 'not-a-category', label: 'not-a-category', villageIds: [] },
    ])
  })
})

describe('armyVillages', () => {
  it('returns the villages that have army entries, as the same village objects', () => {
    const armyEntries = entriesInCategories(ARMY_IDS)
    const expected = villages.filter(village => armyEntries.some(entry => entry.villageId === village.id))
    const result = armyVillages()

    expect(result.map(village => village.id)).toEqual(expected.map(village => village.id))
    result.forEach((village, index) => expect(village).toBe(expected[index]))
    expect(result.map(village => village.id)).toContain('home-village')
  })
})

describe('item lookups', () => {
  const troops = getTroops('home-village')
  const first = troops[0]

  it('finds troops for the home village', () => {
    expect(troops.length).toBeGreaterThan(0)
    expect(first).toBeDefined()
  })

  it('only returns items of the requested village and category', () => {
    for (const village of ['home-village', 'builder-base'] as const) {
      for (const troop of getTroops(village)) {
        expect(troop.village).toBe(village)
        expect(troop.category).toBe('troops')
      }
      for (const hero of getHeroes(village)) expect(hero.category).toBe('heroes')
      for (const spell of getSpells(village)) expect(spell.category).toBe('spells')
    }
  })

  it('finds a troop by id, ignoring letter case', () => {
    expect(getTroop(first.id, 'home-village')).toBe(first)
    expect(getTroop(first.id.toUpperCase(), 'home-village')).toBe(first)
  })

  it('returns undefined for unknown ids and unknown villages', () => {
    expect(getTroop('definitely-not-a-troop', 'home-village')).toBeUndefined()
    expect(getTroops('not-a-village' as never)).toHaveLength(0)
  })

  it('finds level details and returns undefined for a missing level', () => {
    const level = first.levels[0]
    expect(getTroopLevel(first.id, 'home-village', level.level)).toBe(level)
    expect(getTroopLevel(first.id, 'home-village', 9999)).toBeUndefined()
    expect(getTroopLevel('definitely-not-a-troop', 'home-village', 1)).toBeUndefined()
  })

  it('finds hero and spell levels the same way', () => {
    const hero = getHeroes('home-village')[0]
    const spell = getSpells('home-village')[0]
    if (hero) expect(getHeroLevel(hero.id, 'home-village', hero.levels[0].level)).toBe(hero.levels[0])
    if (spell) expect(getSpellLevel(spell.id, 'home-village', spell.levels[0].level)).toBe(spell.levels[0])
  })

  it('only returns seasonal troops from the seasonal list', () => {
    for (const troop of getSeasonalTroops('home-village')) {
      expect(troop.category).toBe('seasonal-troops')
      expect(troop.isSeasonal).toBe(true)
    }
  })

  it('filters hero equipment by hero and finds it by id', () => {
    const all = getHeroEquipment()
    expect(all.length).toBeGreaterThan(0)
    for (const item of all) expect(item.category).toBe('hero-equipment')

    const withHero = all.find(item => item.hero)
    if (withHero?.hero) {
      const forHero = getHeroEquipment(withHero.hero)
      expect(forHero.length).toBeGreaterThan(0)
      for (const item of forHero) expect(slug(item.hero ?? '')).toBe(slug(withHero.hero))
    }
    expect(getHeroEquipment('Nobody At All')).toHaveLength(0)
    expect(getEquipment(all[0].id)).toBe(all[0])
    expect(getEquipment('definitely-not-equipment')).toBeUndefined()
  })

  it('returns a new array each time, so callers cannot change the stored data', () => {
    const before = getTroops('home-village').length
    const list = getTroops('home-village')
    list.length = 0
    expect(getTroops('home-village')).toHaveLength(before)
    expect(getTroops('home-village')).not.toBe(getTroops('home-village'))
  })
})

describe('formatDuration', () => {
  it('shows Instant for zero', () => {
    expect(formatDuration(0)).toBe('Instant')
  })

  it('shows at most the two largest units', () => {
    expect(formatDuration(59)).toBe('59s')
    expect(formatDuration(60)).toBe('1m')
    expect(formatDuration(61)).toBe('1m 1s')
    expect(formatDuration(3661)).toBe('1h 1m')
    expect(formatDuration(90061)).toBe('1d 1h')
    expect(formatDuration(86400 * 3 + 5)).toBe('3d 5s')
  })
})