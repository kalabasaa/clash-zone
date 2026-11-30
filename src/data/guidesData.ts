import { magicItems as getMagicItems } from 'clash-of-clans-data';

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


export const guideIntros = {
  magicItems:
    'Magic Items are special consumables that speed up progress or top up resources. This is a quick overview of the main families.',
  helpers: 'Helpers are assistants that take on a specific kind of work for you so your own time goes further.',
  leagues:
    'Leagues group players by competitive strength. Here they are bundled into three broad stages so you can see the shape of the climb.',
  ranks: '',
  boosts: 'Boosts temporarily speed something up. Pick the one that matches the bottleneck you are facing.',
}
/*
magicItems().books().get(); // all books (Book of Heroes, etc.)
magicItems().hammers().get(); // Hammer of Building, Fighting, Spells
magicItems().potions().get(); // all potions
magicItems().snacks().get(); // all snacks
magicItems().utilities().get(); // all utility items
*/
export const magicItemsCategories = [
  { tag: 'Books', items: getMagicItems().books().get() },
  { tag: 'Hammers', items: getMagicItems().hammers().get() },
  { tag: 'Potions', items: getMagicItems().potions().get() },
  { tag: 'Snacks', items: getMagicItems().snacks().get() },
  { tag: 'Utilities', items: getMagicItems().utilities().get() }
]

export const magicItems: GuideItem[] = magicItemsCategories.flatMap(
  ({ tag, items }) =>
    items.map(({ id, name, description, image }) => ({
      id,
      name,
      tag,
      summary: description,
      image: `/${image}`,
    }))
);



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


