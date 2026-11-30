const ASSET_BASE = 'https://assets.clashk.ing'

export type AssetContext = {
  villageId: string
  categoryId: string
  name: string
}

export const cleanName = (value: string): string =>
  value
    .toLowerCase()
    .replace(/ /g, '_')
    .replace(/\./g, '')
    .replace(/\?/g, '')
    .replace(/\\q/g, '')
    .replace(/’/g, '')

const troopIcon = (name: string) => `${ASSET_BASE}/troops/${cleanName(name)}/icon.webp`

const spellImage = (name: string) => `${ASSET_BASE}/spells/${cleanName(name)}.webp`

const homeBuildingLevel = (name: string, level: number) =>
  `${ASSET_BASE}/buildings/home-village/${cleanName(name)}/level_${level}.webp`

export function getEntryImage(ctx: AssetContext, firstLevel?: number): string | undefined {
  if (ctx.villageId !== 'home-village') return undefined

  switch (ctx.categoryId) {
    case 'troops':
      return troopIcon(ctx.name)
    case 'spells':
      return spellImage(ctx.name)
    case 'buildings':
      return firstLevel === undefined ? undefined : homeBuildingLevel(ctx.name, firstLevel)
    default:
      return undefined
  }
}

export function getLevelImage(ctx: AssetContext, level: number): string | undefined {
  if (ctx.villageId !== 'home-village' || ctx.categoryId !== 'buildings') return undefined
  return homeBuildingLevel(ctx.name, level)
}