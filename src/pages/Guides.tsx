import { useEffect, useRef, useState } from 'react'
import type { ComponentType, KeyboardEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  Flower2,
  Hammer,
  Medal,
  Shield,
  Sparkles,
  Swords,
  TreePine,
  Trophy,
  Users,
} from 'lucide-react'
import PageHero from '../components/common/PageHero'
import PhotoBand from '../components/common/PhotoBand'
import {
  builderLeagueEntries,
  capitalLeagueEntries,
  decorationEntries,
  featureTopics,
  guidesPageIntro,
  helperEntries,
  magicItemEntries,
  obstacleEntries,
  rankEntries,
  referenceIntros,
  resourceEntries,
  warLeagueEntries,
  type GuideEntry,
} from '../data/guidesPageData'


type IconType = ComponentType<{ className?: string; size?: number; strokeWidth?: number }>

const PAGE_SIZE = 10

const IMG = {
  hero: '/imgs/banners/adventure.webp',
  forest: '/imgs/banners/forest.webp',
  night: '/imgs/banners/night.webp',
  river: '/imgs/banners/river.webp',
  chaos: '/imgs/banners/chaos.webp',
  beach: '/imgs/banners/beach.webp',
  cave: '/imgs/banners/cave.jpg',
  adventure: '/imgs/banners/adventure.webp',
  forrest: '/imgs/banners/forrest.jpg',
  sky: '/imgs/banners/sky.webp',
  builder: '/imgs/banners/builder.webp',
}

const REFERENCE: { id: string; label: string; Icon: IconType; count: number }[] = [
  { id: 'resources', label: 'Resources', Icon: Coins, count: resourceEntries.length },
  { id: 'helpers', label: 'Helpers', Icon: Users, count: helperEntries.length },
  { id: 'decorations', label: 'Decorations', Icon: Flower2, count: decorationEntries.length },
  { id: 'obstacles', label: 'Obstacles', Icon: TreePine, count: obstacleEntries.length },
  { id: 'magic-items', label: 'Magic Items', Icon: Sparkles, count: magicItemEntries.length },
  { id: 'ranks', label: 'Ranks', Icon: Medal, count: rankEntries.length },
  { id: 'leagues', label: 'Clan War Leagues', Icon: Trophy, count: warLeagueEntries.length },
  { id: 'builder-base-leagues', label: 'Builder Base Leagues', Icon: Hammer, count: builderLeagueEntries.length },
  { id: 'capital-leagues', label: 'Capital Leagues', Icon: Shield, count: capitalLeagueEntries.length },
].filter((s) => s.count > 0)

const FEATURE_ICONS: Record<string, IconType> = {
  'season-pass': Medal,
  'clan-wars': Swords,
  'clan-war-league': Trophy,
  'raid-weekends': Shield,
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const pageItems = (page: number, pages: number): (number | string)[] => {
  const wanted = [1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages)
  const sorted = [...new Set(wanted)].sort((a, b) => a - b)
  const items: (number | string)[] = []
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) items.push(`gap-${n}`)
    items.push(n)
  })
  return items
}

const pagesOf = (total: number) => Math.max(1, Math.ceil(total / PAGE_SIZE))

const sliceOf = (entries: GuideEntry[], page: number) => entries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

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
    <section className="gp-section" id={id} aria-labelledby={`${id}-title`}>
      <PhotoBand compact image={image} title={title} titleId={`${id}-title`} text={intro} />
      <div className={`page-section texture-dots ${alt ? 'page-alt' : ''}`}>
        <div className="page-section-inner page-section-inner-wide">{children}</div>
      </div>
    </section>
  )
}

function Art({ src, name, tone, className }: { src?: string; name: string; tone: number; className: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className={`gp-letter tone-${tone % 4}`} aria-hidden="true">
        {name.charAt(0)}
      </div>
    )
  }
  return <img className={className} src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
}

type PagerProps = {
  label: string
  page: number
  total: number
  onChange: (page: number) => void
}

function Pager({ label, page, total, onChange }: PagerProps) {
  const pages = pagesOf(total)
  if (pages < 2) return null
  const from = (page - 1) * PAGE_SIZE + 1
  const to = Math.min(page * PAGE_SIZE, total)
  return (
    <>
      <p className="gp-pager-info" aria-live="polite">
        Showing {from} to {to} of {total}
      </p>
      <nav className="gp-pager" aria-label={`${label} pages`}>
        <button type="button" className="gp-pager-btn" disabled={page === 1} onClick={() => onChange(page - 1)}>
          <ChevronLeft size={18} strokeWidth={2.5} />
          Prev
        </button>
        {pageItems(page, pages).map((item) =>
          typeof item === 'string' ? (
            <span className="gp-pager-gap" key={item} aria-hidden="true">
              …
            </span>
          ) : (
            <button
              type="button"
              key={item}
              className="gp-pager-btn"
              aria-current={item === page ? 'page' : undefined}
              aria-label={`Page ${item}`}
              onClick={() => onChange(item)}
            >
              {item}
            </button>
          ),
        )}
        <button type="button" className="gp-pager-btn" disabled={page === pages} onClick={() => onChange(page + 1)}>
          Next
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      </nav>
    </>
  )
}

function LeagueCards({ entries }: { entries: GuideEntry[] }) {
  return (
    <div className="gp-grid">
      {entries.map((entry, i) => (
        <article className="base-card gp-card gp-card-rank" key={entry.id}>
          <Art src={entry.image} name={entry.name} tone={i} className="gp-tile-img" />
          <h3>{entry.name}</h3>
          <p>{entry.summary}</p>
        </article>
      ))}
    </div>
  )
}

export default function Guides() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [decorationPage, setDecorationPage] = useState(1)
  const [obstaclePage, setObstaclePage] = useState(1)
  const decorationGridRef = useRef<HTMLDivElement>(null)
  const obstacleGridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.gp-selectable')) setSelectedId(null)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) =>
    ref.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })

  const goToDecorationPage = (next: number) => {
    setDecorationPage(next)
    scrollTo(decorationGridRef)
  }

  const goToObstaclePage = (next: number) => {
    setObstaclePage(next)
    scrollTo(obstacleGridRef)
  }

  const toggleItem = (id: string) => setSelectedId((prev) => (prev === id ? null : id))

  const onItemKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleItem(id)
    }
  }

  return (
    <main className="page gp">
      <PageHero title={guidesPageIntro.title} subtitle={guidesPageIntro.subtitle} image={IMG.hero} />

      <section className="page-section texture-dots gp-jump-section" aria-label="Jump to a topic">
        <div className="page-section-inner page-section-inner-wide">
          <div className="gp-jump-group">
            <h3 className="gp-jump-heading">Game Reference</h3>
            <ul className="gp-tiles">
              {REFERENCE.map((s) => (
                <li key={s.id}>
                  <Link className="gp-jump" to={`#${s.id}`}>
                    <s.Icon className="gp-watermark" strokeWidth={1.5} />
                    <span className="gp-jump-name">{s.label}</span>
                    <span className="gp-jump-count">{s.count} entries</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="gp-jump-group">
            <h3 className="gp-jump-heading">Game Features</h3>
            <ul className="gp-tiles">
              {featureTopics.map((topic) => {
                const Icon = FEATURE_ICONS[topic.id] ?? Sparkles
                return (
                  <li key={topic.id}>
                    <Link className="gp-jump" to={`#${topic.id}`}>
                      <Icon className="gp-watermark" strokeWidth={1.5} />
                      <span className="gp-jump-name">{topic.title}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <div className="gp-anchor" id="game-reference">
        <PhotoBand
          image={IMG.forest}
          title="Game Reference"
          titleId="game-reference-title"
          text={guidesPageIntro.reference}
        />
      </div>

      <GuideSection id="resources" title="Resources" intro={referenceIntros.resources} image={IMG.river}>
        <div className="gp-grid">
          {resourceEntries.map((entry) => (
            <article className="base-card gp-card gp-card-note gp-card-fixed" key={entry.id}>
              {entry.image && <img className="gp-card-art" src={entry.image} alt="" aria-hidden="true" loading="lazy" />}
              <h3>{entry.name}</h3>
              <p>{entry.summary}</p>
            </article>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="helpers" title="Helpers" intro={referenceIntros.helpers} image={IMG.chaos} alt>
        <div className="gp-grid gp-grid-row">
          {helperEntries.map((entry, i) => (
            <article className="base-card gp-card gp-card-helper" key={entry.id}>
              <div className="gp-helper-media">
                <Art src={entry.image} name={entry.name} tone={i} className="gp-helper-img" />
              </div>
              <div className="gp-helper-body">
                <h3>{entry.name}</h3>
                <p>{entry.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </GuideSection>

      {decorationEntries.length > 0 && (
        <GuideSection id="decorations" title="Decorations" intro={referenceIntros.decorations} image={IMG.beach}>
          <div className="gp-grid" ref={decorationGridRef}>
            {sliceOf(decorationEntries, decorationPage).map((entry, i) => (
              <article className="base-card gp-card gp-card-tile" key={entry.id}>
                <Art src={entry.image} name={entry.name} tone={i} className="gp-tile-img" />
                <h3>{entry.name}</h3>
              </article>
            ))}
          </div>
          <Pager
            label="Decorations"
            page={decorationPage}
            total={decorationEntries.length}
            onChange={goToDecorationPage}
          />
        </GuideSection>
      )}

      {obstacleEntries.length > 0 && (
        <GuideSection id="obstacles" title="Obstacles" intro={referenceIntros.obstacles} image={IMG.cave} alt>
          <div className="gp-grid" ref={obstacleGridRef}>
            {sliceOf(obstacleEntries, obstaclePage).map((entry, i) => (
              <article className="base-card gp-card gp-card-tile" key={entry.id}>
                <Art src={entry.image} name={entry.name} tone={i} className="gp-tile-img" />
                <h3>{entry.name}</h3>
              </article>
            ))}
          </div>
          <Pager label="Obstacles" page={obstaclePage} total={obstacleEntries.length} onChange={goToObstaclePage} />
        </GuideSection>
      )}

      <GuideSection id="magic-items" title="Magic Items" intro={referenceIntros.magicItems} image={IMG.adventure}>
        <div className="gp-grid">
          {magicItemEntries.map((entry) => (
            <article
              className={`base-card gp-card gp-card-note gp-selectable ${selectedId === entry.id ? 'is-selected' : ''}`}
              key={entry.id}
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === entry.id}
              onClick={() => toggleItem(entry.id)}
              onKeyDown={(e) => onItemKey(e, entry.id)}
            >
              {entry.image && <img className="gp-card-art" src={entry.image} alt="" aria-hidden="true" loading="lazy" />}
              <h3>{entry.name}</h3>
              <p>{entry.summary}</p>
            </article>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="ranks" title="Ranks" intro={referenceIntros.ranks} image={IMG.forrest} alt>
        <LeagueCards entries={rankEntries} />
      </GuideSection>

      <GuideSection id="leagues" title="Clan War Leagues" intro={referenceIntros.leagues} image={IMG.sky}>
        <LeagueCards entries={warLeagueEntries} />
      </GuideSection>

      {builderLeagueEntries.length > 0 && (
        <GuideSection
          id="builder-base-leagues"
          title="Builder Base Leagues"
          intro={referenceIntros.builderLeagues}
          image={IMG.builder}
          alt
        >
          <LeagueCards entries={builderLeagueEntries} />
        </GuideSection>
      )}

      {capitalLeagueEntries.length > 0 && (
        <GuideSection
          id="capital-leagues"
          title="Capital Leagues"
          intro={referenceIntros.capitalLeagues}
          image={IMG.forest}
        >
          <LeagueCards entries={capitalLeagueEntries} />
        </GuideSection>
      )}

      <div className="gp-anchor" id="game-features">
        <PhotoBand
          image={IMG.night}
          title="Game Features"
          titleId="game-features-title"
          text={guidesPageIntro.features}
        />
      </div>

      <section className="page-section page-alt texture-dots gp-features">
        <div className="page-section-inner page-section-inner-wide">
          {featureTopics.map((topic, i) => {
            const Icon = FEATURE_ICONS[topic.id]
            return (
              <article
                className={`gp-feature ${i % 2 === 1 ? 'is-flipped' : ''}`}
                id={topic.id}
                key={topic.id}
                aria-labelledby={`${topic.id}-title`}
              >
                <div className="gp-feature-media">
                  {topic.illustration ? (
                    <img src={topic.illustration} alt="" loading="lazy" />
                  ) : (
                    Icon && <Icon className="gp-feature-icon" size={72} strokeWidth={1.5} />
                  )}
                </div>
                <div className="gp-feature-body">
                  <h3 id={`${topic.id}-title`}>{topic.title}</h3>
                  <p className="gp-feature-summary">{topic.summary}</p>
                  <ul className="gp-points">
                    {topic.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {topic.note && <p className="gp-note">{topic.note}</p>}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}