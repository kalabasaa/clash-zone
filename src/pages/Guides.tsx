import { useEffect, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  Flower2,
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
  featureTopics,
  guidesPageIntro,
  referenceCategories,
  type FeatureTopic,
  type GuideEntry,
  type ReferenceCategory,
} from '../data/guidesPageData'


type IconType = ComponentType<{ className?: string; size?: number; strokeWidth?: number }>
type Variant = 'note' | 'tile' | 'rank'

const HERO_IMAGE = '/imgs/banners/adventure.webp'
const PAGE_SIZE = 10

const BANNERS: Record<string, string> = {
  'game-reference': '/imgs/banners/forest.webp',
  'game-features': '/imgs/banners/night.webp',
  resources: '/imgs/banners/river.webp',
  helpers: '/imgs/banners/chaos.webp',
  decorations: '/imgs/banners/beach.webp',
  obstacles: '/imgs/banners/cave.jpg',
  'magic-items': '/imgs/banners/builder.webp',
  ranks: '/imgs/banners/forrest.jpg',
  leagues: '/imgs/banners/sky.webp',
}

const VARIANTS: Record<string, Variant> = {
  resources: 'note',
  helpers: 'note',
  'magic-items': 'note',
  decorations: 'tile',
  obstacles: 'tile',
  ranks: 'rank',
  leagues: 'rank',
}

const PAGED = new Set(['decorations', 'obstacles'])
const FIXED = new Set(['resources'])
const SELECTABLE = new Set(['magic-items'])

const ICONS: Record<string, IconType> = {
  resources: Coins,
  helpers: Users,
  decorations: Flower2,
  obstacles: TreePine,
  ranks: Medal,
  leagues: Trophy,
  'season-pass': Medal,
  'magic-items': Sparkles,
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

function JumpGroup({ label, items }: { label: string; items: { id: string; title: string; count?: number }[] }) {
  return (
    <div className="gp-jump-group">
      <h3 className="gp-jump-heading">{label}</h3>
      <ul className="gp-tiles">
        {items.map(({ id, title, count }) => {
          const Icon = ICONS[id]
          return (
            <li key={id}>
              <Link className="gp-jump" to={`#${id}`}>
                {Icon && <Icon className="gp-watermark" strokeWidth={1.5} />}
                <span className="gp-jump-name">{title}</span>
                {count !== undefined && <span className="gp-jump-count">{count} entries</span>}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function GroupHeading({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className="gp-anchor" id={id}>
      <PhotoBand image={BANNERS[id]} title={title} titleId={`${id}-title`} text={text} />
    </div>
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

type EntryCardProps = {
  entry: GuideEntry
  variant: Variant
  fixed: boolean
  tone: number
  selectable: boolean
  selected: boolean
  onToggle: () => void
}

function EntryCard({ entry, variant, fixed, tone, selectable, selected, onToggle }: EntryCardProps) {
  const classes = [
    'base-card',
    'gp-card',
    `gp-card-${variant}`,
    fixed ? 'gp-card-fixed' : '',
    selectable ? 'gp-selectable' : '',
    selected ? 'is-selected' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const interaction = selectable
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-pressed': selected,
        onClick: onToggle,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onToggle()
          }
        },
      }
    : {}

  if (variant === 'note') {
    return (
      <article className={classes} {...interaction}>
        {entry.image && <img className="gp-card-art" src={entry.image} alt="" aria-hidden="true" loading="lazy" />}
        <h3>{entry.name}</h3>
        <p>{entry.summary}</p>
      </article>
    )
  }

  return (
    <article className={classes} {...interaction}>
      <Art src={entry.image} name={entry.name} tone={tone} className="gp-tile-img" />
      <h3>{entry.name}</h3>
      {variant === 'rank' && <p>{entry.summary}</p>}
    </article>
  )
}

function Pager({
  page,
  pages,
  total,
  label,
  onChange,
}: {
  page: number
  pages: number
  total: number
  label: string
  onChange: (page: number) => void
}) {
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

function ReferenceSection({ category, alt }: { category: ReferenceCategory; alt: boolean }) {
  const variant = VARIANTS[category.id] ?? 'note'
  const paged = PAGED.has(category.id)
  const selectable = SELECTABLE.has(category.id)
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!selectable) return
    const onDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.gp-selectable')) setSelectedId(null)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [selectable])

  const total = category.entries.length
  const pages = paged ? Math.max(1, Math.ceil(total / PAGE_SIZE)) : 1
  const visible = paged ? category.entries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : category.entries

  const goTo = (next: number) => {
    setPage(next)
    gridRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section className="gp-section" id={category.id} aria-labelledby={`${category.id}-title`}>
      <PhotoBand
        compact
        image={BANNERS[category.id]}
        title={category.title}
        titleId={`${category.id}-title`}
        text={category.intro}
      />
      <div className={`page-section texture-dots ${alt ? 'page-alt' : ''}`}>
        <div className="page-section-inner page-section-inner-wide">
          <div className="gp-grid" ref={gridRef}>
            {visible.map((entry, i) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                variant={variant}
                fixed={FIXED.has(category.id)}
                tone={i}
                selectable={selectable}
                selected={selectedId === entry.id}
                onToggle={() => setSelectedId((prev) => (prev === entry.id ? null : entry.id))}
              />
            ))}
          </div>
          {paged && pages > 1 && (
            <Pager page={page} pages={pages} total={total} label={category.title} onChange={goTo} />
          )}
        </div>
      </div>
    </section>
  )
}

function FeatureBlock({ topic, flipped }: { topic: FeatureTopic; flipped: boolean }) {
  const Icon = ICONS[topic.id]
  return (
    <article className={`gp-feature ${flipped ? 'is-flipped' : ''}`} id={topic.id} aria-labelledby={`${topic.id}-title`}>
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
}

export default function Guides() {
  return (
    <main className="page gp">
      <PageHero title={guidesPageIntro.title} subtitle={guidesPageIntro.subtitle} image={HERO_IMAGE} />

      <section className="page-section texture-dots gp-jump-section" aria-label="Jump to a topic">
        <div className="page-section-inner page-section-inner-wide">
          <JumpGroup
            label="Game Reference"
            items={referenceCategories.map((c) => ({ id: c.id, title: c.title, count: c.entries.length }))}
          />
          <JumpGroup label="Game Features" items={featureTopics} />
        </div>
      </section>

      <GroupHeading id="game-reference" title="Game Reference" text={guidesPageIntro.reference} />

      {referenceCategories.map((category, i) => (
        <ReferenceSection key={category.id} category={category} alt={i % 2 === 1} />
      ))}

      <GroupHeading id="game-features" title="Game Features" text={guidesPageIntro.features} />

      <section className="page-section page-alt texture-dots gp-features">
        <div className="page-section-inner page-section-inner-wide">
          {featureTopics.map((topic, i) => (
            <FeatureBlock key={topic.id} topic={topic} flipped={i % 2 === 1} />
          ))}
        </div>
      </section>
    </main>
  )
}