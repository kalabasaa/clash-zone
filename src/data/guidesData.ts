

export const guidesDataStatus = {
  isPlaceholder: true,
  notice:
    'Magic Items, Helpers, Leagues and Boosts currently show temporary sample content, not verified game data. Ranks uses the same ladder data as the Home page.',
}

export type GuideItem = {
  id: string
  name: string
  tag: string
  summary: string
}

export type LeagueGroup = {
  id: string
  name: string
  summary: string
  leagueIds: string[]
}

export type BoostItem = {
  id: string
  name: string
  scope: string
  summary: string
}

export const guideIntros = {
  magicItems:
    'Magic Items are special consumables that speed up progress or top up resources. This is a quick overview of the main families.',
  helpers: 'Helpers are assistants that take on a specific kind of work for you so your own time goes further.',
  leagues:
    'Leagues group players by competitive strength. Here they are bundled into three broad stages so you can see the shape of the climb.',
  ranks: '',
  boosts: 'Boosts temporarily speed something up. Pick the one that matches the bottleneck you are facing.',
}

export const magicItems: GuideItem[] = [
  { id: 'book-of-building', name: 'Book of Building', tag: 'Book', summary: 'Placeholder: speeds up construction work in your village.' },
  { id: 'book-of-fighting', name: 'Book of Fighting', tag: 'Book', summary: 'Placeholder: speeds up troop research.' },
  { id: 'book-of-spells', name: 'Book of Spells', tag: 'Book', summary: 'Placeholder: speeds up spell research.' },
  { id: 'book-of-heroes', name: 'Book of Heroes', tag: 'Book', summary: 'Placeholder: speeds up hero upgrades.' },
  { id: 'rune-of-gold', name: 'Rune of Gold', tag: 'Rune', summary: 'Placeholder: tops up your Gold storage.' },
  { id: 'rune-of-elixir', name: 'Rune of Elixir', tag: 'Rune', summary: 'Placeholder: tops up your Elixir storage.' },
  { id: 'rune-of-dark-elixir', name: 'Rune of Dark Elixir', tag: 'Rune', summary: 'Placeholder: tops up your Dark Elixir storage.' },
]

export const helpers: GuideItem[] = [
  { id: 'builders-apprentice', name: "Builder's Apprentice", tag: 'Construction', summary: 'Placeholder: assists your builders so upgrades finish sooner.' },
  { id: 'lab-assistant', name: 'Lab Assistant', tag: 'Research', summary: 'Placeholder: assists in the Laboratory so research finishes sooner.' },
  { id: 'alchemist', name: 'Alchemist', tag: 'Resources', summary: 'Placeholder: helps turn one kind of resource into another.' },
  { id: 'prospector', name: 'Prospector', tag: 'Resources', summary: 'Placeholder: helps with gathering and collecting rewards.' },
]

export const leagueGroups: LeagueGroup[] = [
  {
    id: 'early',
    name: 'Early Leagues',
    summary: 'Placeholder: where everyone starts. The goal here is to learn the ranked flow and build a steady win rate.',
    leagueIds: ['unranked', 'bronze', 'silver', 'gold'],
  },
  {
    id: 'mid',
    name: 'Mid Leagues',
    summary: 'Placeholder: opponents get noticeably tougher and bases start to matter as much as attacks.',
    leagueIds: ['crystal', 'master'],
  },
  {
    id: 'high',
    name: 'High Leagues',
    summary: 'Placeholder: the competitive top end of the ladder, all the way up to Legend League.',
    leagueIds: ['champion', 'titan', 'legend'],
  },
]

export const boosts: BoostItem[] = [
  { id: 'clock-tower', name: 'Clock Tower Boost', scope: 'Builder Base', summary: 'Placeholder: temporarily speeds up Builder Base activity.' },
  { id: 'builder-potion', name: 'Builder Potion', scope: 'Home Village', summary: 'Placeholder: temporarily speeds up your builders.' },
  { id: 'research-potion', name: 'Research Potion', scope: 'Home Village', summary: 'Placeholder: temporarily speeds up research.' },
  { id: 'training-potion', name: 'Training Potion', scope: 'Home Village', summary: 'Placeholder: temporarily speeds up army production.' },
]
