import { useEffect, useRef } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Hammer,
  Heart,
  Home as HomeIcon,
  LayoutGrid,
  Medal,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'
import SearchBar from '../components/search/SearchBar'
import BaseCard from '../components/cards/BaseCard'
import LeagueCard from '../components/cards/LeagueCard'
import PhotoBand from '../components/common/PhotoBand'
import { leagues, ranksIntro, villages } from '../data/gameData'
import { boosts, guideIntros, helpers, leagueGroups, magicItems } from '../data/guidesData'

const IMG = {
  forest: '/imgs/banners/forest.webp',
  cave: '/imgs/banners/cave.jpg',
  night: '/imgs/banners/night.webp',
  forrest: '/imgs/banners/forrest.jpg',
  beach: '/imgs/banners/beach.webp',
  river: '/imgs/banners/river.webp',
  adventure: '/imgs/banners/adventure.webp',
  builder: '/imgs/banners/builder.webp',
  sky: '/imgs/banners/sky.webp',
  chaos: '/imgs/banners/chaos.webp',
}

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>

const facts = [
  {
    icon: <HomeIcon size={24} />,
    title: 'Home Village',
    text: 'Build your base, train your army, defend your resources, and climb through the Town Hall levels.',
  },
  {
    icon: <Hammer size={24} />,
    title: 'Builder Base',
    text: 'Set sail once you reach Town Hall 6. At Builder Hall 6, unlock O.T.T.O as an extra builder.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Clan Capital',
    text: 'Build together with your clan from Town Hall 6, with a Clan at XP Level 2 or higher.',
  },
  {
    icon: <Trophy size={24} />,
    title: 'Ranked Leagues',
    text: `Earn trophies in Ranked Battles and climb ${leagues.length} leagues, from Skeleton all the way to Legend.`,
  },
]

const features: { Icon: IconType; title: string; text: string }[] = [
  {
    Icon: LayoutGrid,
    title: 'Organized by village',
    text: 'Everything is sorted by Home Village, Builder Base, and Clan Capital, so you always know where to look.',
  },
  {
    Icon: Swords,
    title: 'Troops to structures',
    text: 'Browse troops, heroes, spells, pets, defenses, traps, walls, and buildings in a clean, consistent format.',
  },
  {
    Icon: BookOpen,
    title: 'Learn the systems',
    text: 'Magic items, helpers, leagues, ranks, and boosts are explained right below, no digging required.',
  },
  {
    Icon: Heart,
    title: 'Made by a fan',
    text: 'Built by a player for players. Independent, and not affiliated with Supercell.',
  },
]

const SECTIONS: { id: string; label: string; Icon: IconType; count: number }[] = [
  { id: 'magic-items', label: 'Magic Items', Icon: Sparkles, count: magicItems.length },
  { id: 'helpers', label: 'Helpers', Icon: Users, count: helpers.length },
  { id: 'leagues', label: 'Leagues', Icon: Trophy, count: leagueGroups.length },
  { id: 'ranks', label: 'Ranks', Icon: Medal, count: leagues.length },
  { id: 'boosts', label: 'Boosts', Icon: Zap, count: boosts.length },
]

const leaguesById = Object.fromEntries(leagues.map((l) => [l.id, l]))

type GuideSectionProps = {
  id: string
  title: string
  intro: string
  image: string
  alt?: boolean
  children: ReactNode
}

function GuideSection({ id, title, intro, image, alt, children }: GuideSectionProps) {
  return (
    <section className="guides-section" id={id} aria-labelledby={`${id}-title`}>
      <PhotoBand compact image={image} title={title} titleId={`${id}-title`} text={intro} />
      <div className={`page-section texture-dots ${alt ? 'page-alt' : ''}`}>
        <div className="page-section-inner page-section-inner-wide">{children}</div>
      </div>
    </section>
  )
}

function Avatar({ name, tone }: { name: string; tone: number }) {
  return (
    <div className={`guide-avatar tone-${tone % 4}`} aria-hidden="true">
      {name.charAt(0)}
    </div>
  )
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ticking = false

    const update = () => {
      if (heroRef.current) {
        heroRef.current.style.setProperty('--scroll', `${window.scrollY}px`)
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main className="home page">
      <section className="hero" ref={heroRef}>
        <img className="hero-bg" src="/imgs/bg.webp" alt="" />
        <div className="hero-logo-wrap">
          <img className="hero-logo" src="/logo/logo.webp" alt="ClashZone" />
          <p className="hero-subtext">
            Everything you need to know about Clash of Clans, organized in one place.
          </p>
          <div className="hero-actions">
            <Link className="hero-cta" to="/army">
              Start exploring
            </Link>
            <Link className="hero-cta hero-cta-secondary" to="/about">
              About
            </Link>
          </div>
        </div>
        <img className="hero-fg" src="/imgs/fg.webp" alt="" />
      </section>

      <section className="intro texture-dots">
        <h1>Know Your Game</h1>
        <p>Explore troops, heroes, buildings, spells, and other game content across the three villages of Clash of Clans.</p>
        <SearchBar />
      </section>

      <PhotoBand
        image={IMG.forest}
        title="Three villages. One reference."
        text="Whether you are building your Home Village, sailing to the Builder Base, or growing your Clan Capital, ClashZone keeps the essentials close."
      >
        <div className="glass-grid">
          {facts.map((f) => (
            <article className="glass-card" key={f.title}>
           
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </PhotoBand>

      <section className="page-section texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Why ClashZone</h2>
          <p className="section-lead">A friendly reference that gets out of your way, so you can get back to the battle.</p>
          <div className="card-grid">
            {features.map((f) => (
              <article className="panel feature-card" key={f.title}>
                <f.Icon className="home-watermark" strokeWidth={1.5} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-alt texture-dots" id="guides">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Master the Systems</h2>
          <p className="guides-intro-text">
            Troops and buildings have their own pages. These guides cover everything that supports them. Pick a topic
            to jump straight to it.
          </p>
          <ul className="guides-tiles">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <Link className="guide-tile" to={`#${s.id}`}>
                  <s.Icon className="home-watermark" strokeWidth={1.5} />
                  <span className="guide-tile-label">{s.label}</span>
                  <span className="guide-tile-count">{s.count} entries</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GuideSection id="magic-items" title="Magic Items" intro={guideIntros.magicItems} image={IMG.adventure}>
        <div className="guides-grid guides-grid-center">
          {magicItems.map((item, i) => (
            <BaseCard key={item.id} className="guide-card">
              {item.image ? (
                <img className="guide-img" src={item.image} alt="" loading="lazy" />
              ) : (
                <Avatar name={item.name} tone={i} />
              )}
              <h3>{item.name}</h3>
        
              <p>{item.summary}</p>
            </BaseCard>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="helpers" title="Helpers" intro={guideIntros.helpers} image={IMG.chaos} alt>
        <div className="guides-list guides-list-two">
          {helpers.map((helper, i) => (
            <BaseCard key={helper.id} className="guide-row">
              <Avatar name={helper.name} tone={i + 1} />
              <div className="guide-row-body">
                <h3>{helper.name}</h3>
                <span className="guide-tag">{helper.tag}</span>
                <p>{helper.summary}</p>
              </div>
            </BaseCard>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="leagues" title="Leagues" intro={guideIntros.leagues} image={IMG.forrest}>
        <div className="guides-grid guides-grid-three">
          {leagueGroups.map((group) => (
            <BaseCard key={group.id} className="league-group">
              <h3>{group.name}</h3>
              <p>{group.summary}</p>
              <ul className="league-group-members">
                {group.leagueIds.map((leagueId) => {
                  const league = leaguesById[leagueId]
                  if (!league) return null
                  return (
                    <li key={league.id}>
                      <img
                        src={league.image}
                        alt=""
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.visibility = 'hidden'
                        }}
                      />
                      <span>{league.name}</span>
                    </li>
                  )
                })}
              </ul>
            </BaseCard>
          ))}
        </div>
      </GuideSection>

      <section className="page-section home-ranks texture-dots" id="ranks" aria-labelledby="ranks-title">
        <div className="page-section-inner page-section-inner-wide">
          <h2 id="ranks-title">Ranked Leagues</h2>
          <p className="guides-intro-text">{ranksIntro}</p>
          <div className="league-row">
            {leagues.map((l) => (
              <LeagueCard key={l.id} name={l.name} image={l.image} />
            ))}
          </div>
        </div>
      </section>

      <GuideSection id="boosts" title="Boosts" intro={guideIntros.boosts} image={IMG.sky} alt>
        <div className="guides-list">
          {boosts.map((boost) => (
            <BaseCard key={boost.id} className="guide-row guide-boost">
              <span className="guide-scope">{boost.scope}</span>
              <div className="guide-row-body">
                <h3>{boost.name}</h3>
                <p>{boost.summary}</p>
              </div>
            </BaseCard>
          ))}
        </div>
      </GuideSection>

      <PhotoBand
        image={IMG.forest}
        title="Ready to build your legend?"
        text="Dive into every troop, hero, spell, and structure in Clash of Clans."
      >
        <div className="photo-band-actions">
          <Link className="hero-cta" to="/army">
            Browse the army
          </Link>
          <Link className="hero-cta hero-cta-secondary" to="/structures">
            See structures
          </Link>
        </div>
      </PhotoBand>
    </main>
  )
}