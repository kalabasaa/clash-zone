import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import HomeSearch from '../components/search/HomeSearch'
import PhotoBand from '../components/common/PhotoBand'

const IMG = {
  forest: '/imgs/banners/Clan_Capital_2.webp',
  exploreBanner: '/imgs/banners/Screen_of_the_North.webp',
  beyondBanner: '/imgs/banners/Dark_Ages_2.webp',
  projectBanner: '/imgs/banners/Builder_Base_2.webp',
  army: '/imgs/characters/army_barbarians.webp',
  structures: '/imgs/characters/builder.webp',
  guides: '/imgs/characters/traider.webp',
  competitive: '/imgs/characters/competitive_barbarians.webp',
  credits: '/imgs/characters/credits_barbarian.webp',
}

type Item = { name: string; text: string }

type Box = { x: number; y: number; w: number; h: number; ar: number }

function TrimImg({
  src,
  alt = '',
  className,
  style,
}: {
  src: string
  alt?: string
  className?: string
  style?: CSSProperties
}) {
  const [box, setBox] = useState<Box | null>(null)

  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      try {
        const scale = Math.min(1, 300 / Math.max(img.naturalWidth, img.naturalHeight))
        const cw = Math.max(1, Math.round(img.naturalWidth * scale))
        const ch = Math.max(1, Math.round(img.naturalHeight * scale))
        const canvas = document.createElement('canvas')
        canvas.width = cw
        canvas.height = ch
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return
        ctx.drawImage(img, 0, 0, cw, ch)
        const data = ctx.getImageData(0, 0, cw, ch).data
        let x0 = cw
        let y0 = ch
        let x1 = -1
        let y1 = -1
        for (let y = 0; y < ch; y++) {
          for (let x = 0; x < cw; x++) {
            if (data[(y * cw + x) * 4 + 3] > 40) {
              if (x < x0) x0 = x
              if (x > x1) x1 = x
              if (y < y0) y0 = y
              if (y > y1) y1 = y
            }
          }
        }
        if (x1 < 0 || cancelled) return
        const w = (x1 - x0 + 1) / cw
        const h = (y1 - y0 + 1) / ch
        setBox({ x: x0 / cw, y: y0 / ch, w, h, ar: (w * img.naturalWidth) / (h * img.naturalHeight) })
      } catch {
        return
      }
    }
    img.src = src
    return () => {
      cancelled = true
    }
  }, [src])

  if (!box) {
    return <img className={className} src={src} alt={alt} aria-hidden={alt ? undefined : true} loading="lazy" style={style} />
  }

  return (
    <span
      className={`trim ${className ?? ''}`}
      style={{ ...style, '--ar': box.ar, aspectRatio: String(box.ar) } as CSSProperties}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <img
        src={src}
        alt=""
        style={{
          position: 'absolute',
          width: `${100 / box.w}%`,
          height: `${100 / box.h}%`,
          left: `${(-box.x / box.w) * 100}%`,
          top: `${(-box.y / box.h) * 100}%`,
          maxWidth: 'none',
        }}
      />
    </span>
  )
}

function SectionBanner({ image, label, text }: { image: string; label: string; text: string }) {
  return (
    <section className="section-banner" style={{ backgroundImage: `url('${image}')` }}>
      <div className="section-banner-inner">
        <h2>{label}</h2>
        <p>{text}</p>
      </div>
    </section>
  )
}

type FeatureRowProps = {
  id: string
  title: string
  lead: string
  more?: string
  items: Item[]
  image: string
  imageAlt: string
  side: 'left' | 'right' | 'bottom'
  alt?: boolean
  size?: 'sm' | 'lg' | 'xl'
  children: ReactNode
}

function FeatureRow({ id, title, lead, more, items, image, imageAlt, side, alt, size, children }: FeatureRowProps) {
  const cls = ['feature-row', `feature-row-${id}`, `feature-row-${side}`, alt && 'feature-row-alt', size && `feature-row-${size}`, 'texture-dots']
    .filter(Boolean)
    .join(' ')

  return (
    <section className={cls} aria-labelledby={`${id}-title`}>
      <div className="feature-row-inner">
        <div className="feature-row-text">
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{lead}</p>
          {more && <p>{more}</p>}
          {side !== 'bottom' && items.length > 0 && (
            <ul className="feature-list">
              {items.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          )}
          {side === 'bottom' ? (
            <div className="feature-pills">
              {items.map((item) => (
                <Link key={item.name} className="hero-cta" to="/guides">
                  {item.name}
                </Link>
              ))}
              {children}
            </div>
          ) : (
            <div className="feature-row-actions">{children}</div>
          )}
        </div>
        <div className="feature-row-media">
          <TrimImg className="feature-row-img" src={image} alt={imageAlt} />
        </div>
      </div>
    </section>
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
            Everything you need to know about Clash of Clans, organized in one place. Browse every troop, hero, spell,
            and structure, learn how the game's systems work, and find what you need without digging through noise.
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

      <section className="about-home texture-dots" aria-labelledby="about-title">
        <h2 id="about-title">About ClashZone</h2>
        <p>
          ClashZone is a fan-made Clash of Clans encyclopedia created by Renier Tambogon, bringing together game
          information, troops, heroes, structures, and guides in one place.
        </p>
        <Link className="hero-cta hero-cta-dark" to="/about">
          More about the project
        </Link>
      </section>

      <SectionBanner
        image={IMG.exploreBanner}
        label="EXPLORE THE GAME"
        text="Discover the units and structures that shape the battlefield."
      />
      <div className="search-strip">
        <HomeSearch />
      </div>

      <FeatureRow
        id="army"
        title="Explore the Army"
        lead="Every attack starts with the right army. Look up the units you can train, the heroes who lead them, and the spells and machines that back them up."
        more="Each entry is laid out in the same clear format, so comparing two troops or planning a new composition takes seconds."
        items={[
          { name: 'Troops', text: 'The core units that make up your attacking force.' },
          { name: 'Heroes', text: 'Powerful leaders with unique abilities.' },
          { name: 'Pets', text: 'Companions that fight beside your heroes.' },
          { name: 'Spells', text: 'Heal, rage, freeze, and turn the tide of battle.' },
          { name: 'Siege Machines', text: 'Machines built to break through defenses.' },
          { name: 'Guardians', text: 'Browse every guardian in the game.' },
        ]}
        image={IMG.army}
        imageAlt="Barbarians marching into battle"
        side="right"
        size="lg"
      >
        <Link className="hero-cta" to="/army">
          Explore the army
        </Link>
      </FeatureRow>

      <FeatureRow
        id="structures"
        title="Explore Structures"
        lead="A strong village is built, not found. See what each structure does, what it costs, and how it helps you grow or hold off attackers."
        more="From the first collector to the last wall segment, every building is covered in one consistent layout."
        items={[
          { name: 'Buildings', text: 'Collectors, storages, and the buildings that run your village.' },
          { name: 'Defenses', text: 'Cannons, towers, and more that stop attackers.' },
          { name: 'Traps', text: 'Hidden hazards that trigger when enemies step on them.' },
          { name: 'Walls', text: 'Barriers that slow attackers and shape their path.' },
        ]}
        image={IMG.structures}
        imageAlt="A builder at work"
        side="left"
        alt
        size="xl"
      >
        <Link className="hero-cta" to="/structures">
          Explore structures
        </Link>
      </FeatureRow>

      <SectionBanner
        image={IMG.beyondBanner}
        label="BEYOND THE BATTLE"
        text="Explore game knowledge, useful resources, and competitive activities."
      />

      <FeatureRow
        id="guides"
        title="Featured Game Guides"
        lead="Troops and buildings are only half the game. These guides explain the systems that keep your village growing: what you spend, what speeds you up, and how you climb."
        more="Read a quick overview here, then open the Guides page for the full picture."
        items={[
          { name: 'Magic Items', text: 'Books, potions, and hammers that speed up progress.' },
          { name: 'Resources', text: 'Gold, Elixir, Dark Elixir, Gems, and more.' },
          { name: 'Helpers', text: 'Assistants that lend a hand with your village.' },
        ]}
        image={IMG.guides}
        imageAlt="A trader with magic items"
        side="right"
      >
        <Link className="hero-cta" to="/guides">
          Browse all guides
        </Link>
      </FeatureRow>

      <FeatureRow
        id="competitive"
        title="Competitive Play"
        lead="Battles are better with a clan behind you. Learn how clans fight each other, compete for league medals, and raid together."
        more="Clan Wars pit two clans against each other, Clan War League is a group competition for medals, and Raid Weekends let your clan raid Clan Capital districts together."
        items={[
          { name: 'Clan Wars', text: 'Two clans face off in a battle of attacks.' },
          { name: 'Clan War League', text: 'Clans compete in groups for medals and rewards.' },
          { name: 'Raid Weekends', text: 'Raid Clan Capital districts together with your clan.' },
        ]}
        image={IMG.competitive}
        imageAlt="Barbarians ready for war"
        side="bottom"
        alt
        size="xl"
      >
        <Link className="hero-cta" to="/guides">
          Read competitive guides
        </Link>
      </FeatureRow>

      <SectionBanner
        image={IMG.projectBanner}
        label="BEHIND THE PROJECT"
        text="Discover the people, resources, and work behind ClashZone."
      />

      <FeatureRow
        id="credits"
        title="Credits"
        lead="ClashZone is a fan project, and it would not exist without the games, resources, and people it draws from."
        more="See who deserves the thanks, and where the information and artwork come from."
        items={[]}
        image={IMG.credits}
        imageAlt="A barbarian holding a scroll"
        side="right"
        size="sm"
      >
        <Link className="hero-cta" to="/credits">
          View credits
        </Link>
      </FeatureRow>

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