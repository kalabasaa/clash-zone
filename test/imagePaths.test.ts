import { describe, expect, it } from 'vitest'

import { getEntryImage, getLevelImage } from './imagePaths'

type Ctx = { villageId: string; categoryId: string; name: string }

const ctx = (villageId: string, categoryId: string, name: string): Ctx => ({ villageId, categoryId, name })

const SAMPLES: Ctx[] = [
  ctx('home-village', 'troops', 'Barbarian'),
  ctx('home-village', 'troops', 'Archer'),
  ctx('home-village', 'heroes', 'Barbarian King'),
  ctx('home-village', 'hero-equipment', 'Giant Gauntlet'),
  ctx('home-village', 'defenses', 'Cannon'),
  ctx('home-village', 'troops', 'P.E.K.K.A'),
  ctx('builder-base', 'troops', 'Raged Barbarian'),
  ctx('builder-base', 'heroes', 'Battle Machine'),
  ctx('clan-capital', 'spells', 'Healing Spell'),
  ctx('clan-capital', 'defenses', "Builder's Hut"),
]

const ODD_INPUTS: Ctx[] = [
  ctx('', '', ''),
  ctx('unknown-village', 'unknown-category', 'Unknown Thing'),
  ctx('home-village', 'troops', '   '),
  ctx('home-village', 'troops', 'Name With / Slash & Symbols?'),
  ctx('home-village', 'troops', 'ÄÖÜ Ünïcode ’ Quote'),
]

const isUsablePath = (value: string | undefined) =>
  value === undefined ||
  (typeof value === 'string' && value.length > 0 && !/undefined|null|\[object/i.test(value))

describe('getEntryImage', () => {
  it('returns a usable string or undefined for known entries', () => {
    for (const sample of SAMPLES) {
      expect(isUsablePath(getEntryImage(sample))).toBe(true)
      expect(isUsablePath(getEntryImage(sample, 1))).toBe(true)
    }
  })

  it('treats a missing level the same as an undefined level', () => {
    for (const sample of SAMPLES) {
      expect(getEntryImage(sample)).toEqual(getEntryImage(sample, undefined))
    }
  })

  it('is deterministic for the same input', () => {
    for (const sample of SAMPLES) {
      expect(getEntryImage(sample, 3)).toEqual(getEntryImage({ ...sample }, 3))
    }
  })

  it('does not modify the context it receives', () => {
    for (const sample of SAMPLES) {
      const frozen = Object.freeze({ ...sample })
      expect(() => getEntryImage(frozen, 2)).not.toThrow()
      expect(frozen).toEqual(sample)
    }
  })

  it('does not throw for unknown or unusual input', () => {
    for (const odd of ODD_INPUTS) {
      expect(() => getEntryImage(odd)).not.toThrow()
      expect(() => getEntryImage(odd, 0)).not.toThrow()
      expect(() => getEntryImage(odd, 9999)).not.toThrow()
      expect(isUsablePath(getEntryImage(odd))).toBe(true)
    }
  })

  it('gives different entries in the same category different paths', () => {
    const barbarian = getEntryImage(ctx('home-village', 'troops', 'Barbarian'))
    const archer = getEntryImage(ctx('home-village', 'troops', 'Archer'))
    if (barbarian !== undefined && archer !== undefined) {
      expect(barbarian).not.toEqual(archer)
    }
  })
})

describe('getLevelImage', () => {
  it('returns a usable string or undefined for known entries and common levels', () => {
    for (const sample of SAMPLES) {
      for (const level of [1, 2, 5, 10, 20]) {
        expect(isUsablePath(getLevelImage(sample, level))).toBe(true)
      }
    }
  })

  it('is deterministic for the same input', () => {
    for (const sample of SAMPLES) {
      expect(getLevelImage(sample, 4)).toEqual(getLevelImage({ ...sample }, 4))
    }
  })

  it('does not modify the context it receives', () => {
    for (const sample of SAMPLES) {
      const frozen = Object.freeze({ ...sample })
      expect(() => getLevelImage(frozen, 2)).not.toThrow()
      expect(frozen).toEqual(sample)
    }
  })

  it('does not throw for unknown input or out-of-range levels', () => {
    for (const odd of ODD_INPUTS) {
      for (const level of [-1, 0, 1, 9999]) {
        expect(() => getLevelImage(odd, level)).not.toThrow()
        expect(isUsablePath(getLevelImage(odd, level))).toBe(true)
      }
    }
  })
})