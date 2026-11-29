import { Image as ImageIcon, Scale } from 'lucide-react'
import { ReactIcon, RouterIcon, ViteIcon, TypeScriptIcon, Html5Icon, Css3Icon } from '../components/common/TechIcons'
import { GithubIcon } from '../components/common/SocialIcons'
import Button from '../components/common/Button'
import PhotoBand from '../components/common/PhotoBand'
import PageHero from '../components/common/PageHero'
import SectionDivider from '../components/common/SectionDivider'
import Disclaimer from '../components/utils/Disclaimer'

const fonts = [
  {
    name: 'Lilita One',
    family: "'Lilita One', sans-serif",
    designer: 'Juan Montoreano',
    href: 'https://fonts.google.com/specimen/Lilita+One',
  },
  {
    name: 'Nunito Sans',
    family: "'Nunito Sans', sans-serif",
    designer: 'Vernon Adams, Jacques Le Bailly, Manvel Shmavonyan, and Alexei Vanyashin',
    href: 'https://fonts.google.com/specimen/Nunito+Sans',
  },
]

const glyphs = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  special: "! @ # $ % ^ & * ( ) - _ = + [ ] { } ; : ' \" , . < > / ? \\ | ` ~",
}

const OFL_URL = 'https://openfontlicense.org/open-font-license-official-text/'

export default function Credits() {
  return (
    <main className="page">
      <PageHero
        title="Credits"
        subtitle="ClashZone uses third-party fonts, images, packages, and resources to create its visual experience. We acknowledge the original creators and sources of these materials."
        image="/imgs/banners/beach.webp"
      />

      <section className="page-section texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Special Thanks</h2>
          <article className="panel credit-feature">
            <div>
              <h3>clash-of-clans-data</h3>
              <p>
                A special acknowledgment to <strong>chiefpansancolt</strong> for creating and maintaining this
                community package, which provides structured Clash of Clans game data and related resources that help
                power ClashZone's encyclopedia experience.
              </p>
              <p>
                Its work makes it easier for developers to access, organize, and present information about the game's
                content across its different villages. We sincerely appreciate the time and effort invested in
                maintaining this resource and making it available to the developer community.
              </p>
              <div className="credit-links">
                <Button label="Project" color="#333" icon={<GithubIcon />} href="https://github.com/chiefpansancolt/clash-of-clans-data" />
                <Button label="Maintainer" color="#c9972f" icon={<GithubIcon />} href="https://github.com/chiefpansancolt" />
                <Button label="Documentation" color="#4a8a3a" href="https://coc-data.chiefpansancolt.dev/" />
              </div>
              <p className="credit-disclaimer">
                ClashZone is an independent project and is not affiliated with or endorsed by the package's maintainer.
              </p>
            </div>
          </article>
        </div>
      </section>

      <PhotoBand
        compact
        image="/imgs/banners/cave.jpg"
        quote="Great projects are built on the work of a generous community."
      />

      <section className="page-section page-alt credit-map texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Typography</h2>
          <div className="card-grid">
            {fonts.map((f) => (
              <article className="panel font-card" key={f.name}>
                <span className="font-sample" style={{ fontFamily: f.family }} aria-hidden="true">
                  Aa
                </span>
                <h3>{f.name}</h3>
                
                <div className="font-glyphs" style={{ fontFamily: f.family }} aria-hidden="true">
                  <p>{glyphs.upper}</p>
                  <p>{glyphs.lower}</p>
                  <p>{glyphs.numbers}</p>
                  <p>{glyphs.special}</p>
                </div>
                <p>Designer: {f.designer}</p>
                <div className="font-meta">
                  <Button label="SIL Open Font License 1.1" color="#c9972f" href={OFL_URL} />
                  <Button label="Source" color="#4a8a3a" href={f.href} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section texture-dots">
        <div className="page-section-inner">
          <h2>Images and Artwork</h2>
          <article className="panel note-card">
            <div>
              <p>
                Some of the images used across ClashZone, including banners and background artwork, were generated
                with AI using Google's Gemini. They were created as original visuals to support the look and feel of
                the site and are not taken from any specific artist's work.
              </p>
              <p>
                Other visual references were discovered through Pinterest. Pinterest is a discovery and bookmarking
                platform, not necessarily the original creator or copyright holder of the images shared there.
                Original creators and source links should be credited individually whenever available.
              </p>
              
            </div>
          </article>
        </div>
      </section>

      <section className="page-section texture-dots">
        <div className="page-section-inner page-section-inner-wide">
            <h2>Icons</h2>
            <div className="card-grid">
            <article className="panel font-card">
                <h3>Tech Stack Icons</h3>
                <p>
                Special thanks to Tech Stack Icons for making a wide range of 
                recognizable technology icons available, helping showcase the tools and technologies used in ClashZone.
                </p>
                <div className="font-meta">
                <Button label="Website" color="#4a8a3a" href="https://www.tech-stack-icons.com/" />
                <Button label="Package" color="#E63946" href="https://www.npmjs.com/package/tech-stack-icons" />
                </div>
            </article>

            <article className="panel font-card">
                <h3>Lucide React</h3>
                <p>
                We appreciate the Lucide contributors for their continued work on an open-source icon 
                library that helps bring clarity and visual consistency to ClashZone's interface.
                </p>
                <div className="font-meta">
                <Button label="Website" color="#4a8a3a" href="https://lucide.dev/" />
                <Button label="Github" color="#1C1C1C" href="https://github.com/lucide-icons/lucide" />
                </div>
            </article>
            </div>
        </div>
      </section>

      <SectionDivider from="var(--bg)" to="var(--card)" />

      <section className="page-section page-alt texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Built With</h2>
          <div className="credit-group">
            <h3>Packages and Libraries</h3>
            <ul className="tech-list">
              <li className="tech-badge"><ReactIcon /> React</li>
              <li className="tech-badge"><ReactIcon /> React DOM</li>
              <li className="tech-badge"><RouterIcon /> React Router DOM</li>
            </ul>
          </div>
          <div className="credit-group">
            <h3>Development Tools</h3>
            <ul className="tech-list">
              <li className="tech-badge"><ViteIcon /> Vite</li>
              <li className="tech-badge"><TypeScriptIcon /> TypeScript</li>
              <li className="tech-badge"><Html5Icon /> HTML5</li>
              <li className="tech-badge"><Css3Icon /> CSS3</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider from="var(--card)" to="var(--bg)" />

      <section className="page-section texture-dots">
        <div className="page-section-inner">
          <h2>Game and Intellectual Property</h2>
          <article className="panel note-card">
            <div>
              <p>
                ClashZone references Clash of Clans and its game-related content. All related trademarks, game assets,
                characters, and intellectual property belong to their respective owners, including Supercell.
              </p>
              <p>
                ClashZone is an independent, fan-made educational project and is not affiliated with, endorsed,
                sponsored, or specifically approved by Supercell.
              </p>
            </div>
          </article>
        </div>
      </section>

      <SectionDivider from="var(--bg)" to="#111" />

      <Disclaimer />
    </main>
  )
}