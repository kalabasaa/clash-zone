import type { ComponentType } from 'react'
import {
  Bomb,
  BrickWall,
  Building2,
  Castle,
  Crown,
  FlaskConical,
  Gift,
  Hammer,
  Home,
  Landmark,
  PawPrint,
  Pickaxe,
  Shield,
  ShieldHalf,
  Sword,
  Swords,
  Tent,
  Truck,
  Users,
  Wrench,
} from 'lucide-react'

export type ExploreIcon = ComponentType<{ size?: number; className?: string; strokeWidth?: number }>

const CATEGORY_ICONS: Record<string, ExploreIcon> = {
  troops: Users,
  'seasonal-troops': Gift,
  heroes: Crown,
  'hero-equipment': Sword,
  guardians: ShieldHalf,
  pets: PawPrint,
  spells: FlaskConical,
  'siege-machines': Truck,
  defenses: Shield,
  traps: Bomb,
  walls: BrickWall,
  buildings: Building2,
  army: Tent,
  crafted: Wrench,
  resources: Pickaxe,
  'town-hall': Landmark,
}

const VILLAGE_ICONS: Record<string, ExploreIcon> = {
  'home-village': Home,
  'builder-base': Hammer,
  'clan-capital': Castle,
}

export const categoryIcon = (id: string): ExploreIcon => CATEGORY_ICONS[id] ?? Swords
export const villageIcon = (id: string): ExploreIcon => VILLAGE_ICONS[id] ?? Home