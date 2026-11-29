import { useState } from 'react'
import type { ComponentType } from 'react'
import { Bug, Code, Database, Folder, Layers, Plug, Puzzle, Smartphone } from 'lucide-react'
import Button from '../components/common/Button'
import PhotoBand from '../components/common/PhotoBand'
import PageHero from '../components/common/PageHero'
import SectionDivider from '../components/common/SectionDivider'
import Disclaimer from '../components/utils/Disclaimer'
import { villages } from '../data/gameData'
import {
  Css3Logo,
  GitLogo,
  Html5Logo,
  JavaScriptLogo,
  PhotoshopLogo,
  ReactLogo,
  RouterLogo,
  TypeScriptLogo,
  ViteLogo,
} from '../components/common/TechIcons'
import { legalLastUpdated, privacySections, termsSections, type LegalSection } from '../data/legalContent'

const villageCopy: Record<string, string> = {
  'home-village':
    'The original village experience, featuring its buildings, defenses, troops, spells, heroes, equipment, pets, traps, walls, and other related content.',
  'builder-base': 'A separate village environment with its own buildings, defenses, troops, and progression systems.',
  'clan-capital':
    'The cooperative village-building experience, featuring districts, capital buildings, troops, spells, and other related content.',
}

const goals: { Icon: ComponentType<{ className?: string; strokeWidth?: number }>; title: string; text: string }[] = [
  { Icon: Layers, title: 'Build a complete web application', text: 'Experience the process of planning, structuring, developing, and improving a multi-page website.' },
  { Icon: Code, title: 'Understand React development', text: 'Learn component-based architecture, reusable components, props, state, and how different parts of an application work together.' },
  { Icon: Puzzle, title: 'Improve TypeScript skills', text: 'Apply type definitions and type safety when organizing components and handling structured information.' },
  { Icon: Folder, title: 'Practice frontend architecture', text: 'Develop a maintainable folder structure and understand how to separate responsibilities across components, pages, and data.' },
  { Icon: Smartphone, title: 'Develop responsive interfaces', text: 'Create layouts that remain usable and consistent across different screen sizes.' },
  { Icon: Database, title: 'Work with structured data', text: 'Organize game information into meaningful categories and present it in a consistent format.' },
  { Icon: Plug, title: 'Explore data integration', text: 'Build a foundation for working with external data sources and APIs as the project evolves.' },
  { Icon: Bug, title: 'Improve problem-solving skills', text: 'Learn to debug issues, evaluate implementation decisions, and understand the reasons behind different approaches.' },
]

const tech: { name: string; text: string; Logo: ComponentType<{ className?: string }> }[] = [
  { Logo: ReactLogo, name: 'React', text: 'Building the user interface through reusable components.' },
  { Logo: TypeScriptLogo, name: 'TypeScript', text: 'Adding type safety and structure to the codebase.' },
  { Logo: ViteLogo, name: 'Vite', text: 'Providing the development environment and build tooling.' },
  { Logo: RouterLogo, name: 'React Router', text: 'Handling navigation between pages.' },
  { Logo: PhotoshopLogo, name: 'Photoshop', text: 'Creating and refining visual assets, layouts, and design ideas for the interface.' },
  { Logo: Html5Logo, name: 'HTML5', text: 'Structuring the website content.' },
  { Logo: Css3Logo, name: 'CSS3', text: 'Styling layouts, components, and responsive interfaces.' },
  { Logo: JavaScriptLogo, name: 'JavaScript', text: 'Powering the logic and interactivity behind the interface.' },
  { Logo: GitLogo, name: 'Git', text: 'Tracking changes and managing the project history.' },
]

const IMG = {
  forrest: '/imgs/banners/forrest.jpg',
  sky: '/imgs/banners/sky.webp',
  chaos: '/imgs/banners/chaos.webp',
  night: '/imgs/banners/night.webp',
}

const COC_TAG = '#GRUJYGJ82'

function CopyButton({ value, label, color }: { value: string; label: string; color: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return <Button label={copied ? 'Copied!' : label} color={color} onClick={copy} />
}

function LegalList({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="legal-list">
      {sections.map((section) => (
        <details className="legal-details" key={section.title}>
          <summary>
            <span className="legal-title">{section.title}</span>
            <span className="legal-chevron" aria-hidden="true" />
          </summary>
          <div className="legal-body">
            {section.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {section.items && (
              <ul className="legal-bullets">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <main className="page">
      <PageHero
        title="About ClashZone"
        subtitle="A fan-made Clash of Clans encyclopedia built as a personal learning project by an aspiring developer."
        image="/imgs/banners/river.webp"
      />

      <section className="page-section texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Meet the Developer</h2>
          <div className="panel profile-card">
            <img className="developer-photo" src="/imgs/profile.webp" alt="Renier Jhon Tambogon" />
            <div className="developer-text">
              <h3 className="profile-name">Renier Tambogon</h3>
              <p className="profile-alias">online as kalabasaa</p>

              <p>I'm a web developer with a particular interest in backend development. I've always been
                fascinated by how systems are structured, how their different parts work together, and
                the architecture behind the applications we use.</p>

              <p>I also have a background in graphic design, having previously worked as a layout artist for
                my university's official publications, where I used Adobe Photoshop to bring ideas to life.</p>

              <p>I enjoy building things, experimenting with different technologies, and sometimes breaking
                things I don't fully understand just to figure out how they work. For me, every project is
                an opportunity to explore, learn, and turn ideas into something useful. I'm always looking
                for ways to improve, discover something new, and build better things along the way.</p>

              <p></p>
            </div>
          </div>
          <p className="pull-quote">
            ClashZone is one way I bring those interests together. It gives me an opportunity to work on something I
            genuinely enjoy while challenging myself to become a better developer.
          </p>
          <dl className="fact-grid">
            <div className="panel fact"><dt>Name</dt><dd>Renier Jhon Tambogon</dd></div>
            <div className="panel fact"><dt>Online alias</dt><dd>kalabasaa</dd></div>
            <div className="panel fact"><dt>Field</dt><dd>Web and Software Development</dd></div>
            <div className="panel fact"><dt>Education</dt><dd>BS Information Technology</dd></div>
          </dl>
        </div>
      </section>

      <PhotoBand compact image={IMG.sky} title="Social Links" text="Say hello, or find me in game.">
        <div className="contact-list">
          <Button label="GitHub" color="#24292F" href="https://github.com/kalabasaa" />
          <Button label="Facebook" color="#1877F2" href="https://facebook.com/renierjhon.tambogon" />
          <Button label="Steam" color="#171A21" href="https://steamcommunity.com/id/kalabasaa/" />
          <Button label="Discord" color="#5865F2" href="https://discord.com/channels/kalabasaa_" />
          <CopyButton value={COC_TAG} label="Clash of Clans" color="#c9972f" />
        </div>
      </PhotoBand>

      <section className="page-section page-alt texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>About the Project</h2>
          <p className="section-lead">
            ClashZone is an independent, fan-made Clash of Clans encyclopedia. It brings information about the game
            into one organized and accessible place, so players can explore its content without digging through
            scattered sources.
          </p>
          <div className="village-trio">
            {villages.map((v, i) => (
              <article className="panel village-tile" key={v.id}>
                <img className={`tone-${i}`} src={v.hallImage} alt="" loading="lazy" />
                <h3>{v.name}</h3>
                <p>{villageCopy[v.id]}</p>
              </article>
            ))}
          </div>
          <p className="about-after">
            Beyond the three villages, ClashZone aims to organize leagues, ranks, units, structures, and other
            reference information into categories, so visitors can find and explore what they are looking for.
          </p>
        </div>
      </section>

      <SectionDivider from="var(--card)" to="var(--bg)" />

      <section className="page-section page-alt about-map texture-dots">
        <div className="page-section-inner">
          <h2>Why I Built ClashZone</h2>
          <article className="panel why-card">
            <p className="why-lead">
              I started ClashZone because I wanted to build something around a game I've enjoyed playing for years.
            </p>
            <p>ClashZone started with a simple idea: combine a game I enjoy with something I want to get better at.</p>
            <p>
              I'm not a pro player, just an ordinary player who enjoys Clash of Clans. The game has so much content
              spread across different villages, troops, heroes, buildings, equipment, and more. I thought it would be
              interesting to bring all that information together in one place and turn it into an encyclopedia.
            </p>
            <p>
              But there's another reason I started this project. I wanted something that would challenge me as a
              developer. Instead of just following tutorials or building small exercises, I wanted to work on
              something of my own and experience what it's like to build a complete website, from planning its
              structure and designing the interface to writing the code and organizing the data.
            </p>
            <p>
              I'm using ClashZone as a way to learn by actually building things. I get to experiment with
              technologies, make mistakes, figure out problems, and understand why things work the way they do.
              There's still a lot I want to improve, and that's part of what makes this project worth working on.
            </p>
          </article>
        </div>
      </section>

      <PhotoBand
        compact
        image={IMG.forrest}
        quote="ClashZone is not just about the finished website. It is also about the development process behind it."
      />

      <section className="page-section page-alt texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Project Goals</h2>
          <p className="section-lead">
            ClashZone serves two purposes: providing a useful game reference and giving me a practical environment to
            develop my skills.
          </p>
          <div className="card-grid goal-grid">
            {goals.map((g) => (
            <article className="panel goal-card" key={g.title}>
                <g.Icon className="tech-watermark tech-watermark-lucide" strokeWidth={1.5} />
                <h3>{g.title}</h3>
                <p>{g.text}</p>
            </article>
            ))}
          </div>
        </div>
      </section>

      <PhotoBand
        compact
        image={IMG.chaos}
        title="Technologies"
        text="ClashZone is built using the following technologies and tools."
      />

      <section className="page-section texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <div className="card-grid tech-grid">
            {tech.map((t) => (
              <article className="panel tech-card" key={t.name}>
                <t.Logo className="tech-watermark" />
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
          <p className="about-after">The project also explores community-maintained game data resources to support its encyclopedia content.</p>
        </div>
      </section>

    <PhotoBand
        image={IMG.night}
        title="Work With Me"
        text="Open to opportunities, collaborations, and freelance projects. If you're looking for a developer or designer, feel free to reach out."
        >
        <div className="contact-list">
          <Button label="GitHub" color="#24292F" href="https://github.com/kalabasaa" />
          <Button label="Portfolio" color="#5F6368" href="https://reniertambogon.vercel.app" />
          <Button label="Email" color="#EA4335" href="mailto:renierrtambogon@gmail.com" />
          <Button label="LinkedIn" color="#0A66C2" href="https://www.linkedin.com/in/renier-jhon-tambogon/" />
          <Button label="Telegram" color="#2CA5E0" href="https://t.me/u_kalabasaa" />
          <Button label="WhatsApp" color="#25D366" href="https://wa.me/639070506895" />
        </div>
      </PhotoBand>

      <section className="page-section page-alt texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <div className="legal-grid">
            <article className="panel legal-card" id="terms">
              <header className="legal-head">
                <h2>Terms of Use</h2>
                <span className="chip">Last updated: {legalLastUpdated}</span>
              </header>
              <div className="legal-scroll">
                <LegalList sections={termsSections} />
              </div>
            </article>

            <article className="panel legal-card" id="privacy">
              <header className="legal-head">
                <h2>Privacy Policy</h2>
                <span className="chip">Last updated: {legalLastUpdated}</span>
              </header>
              <div className="legal-scroll">
                <LegalList sections={privacySections} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <SectionDivider from="var(--card)" to="#111" />

      <Disclaimer title="Disclaimer" id="disclaimer" />
    </main>
  )
}