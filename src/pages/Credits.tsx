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
        image="/imgs/banners/header_banner/Clashiversary14.webp"
      />

      <section className="page-section texture-dots">
        <div className="page-section-inner page-section-inner-wide">
          <h2>Special Thanks</h2>
          <article className="panel credit-feature credit-moss">
            <div>
              <h3>clash-of-clans-data</h3>
              <p>
                A special acknowledgment to <strong>chiefpansancolt</strong> for creating and maintaining this
                community package, which provides structured Clash of Clans game data and image assets that help
                power ClashZone's encyclopedia experience.
              </p>
              <p>
                Its work makes it easier for developers to access, organize, and present information about the game's
                content across its different villages. We sincerely appreciate the time and effort invested in
                maintaining this resource and making it available to the developer community.
              </p>
              <p>
                <strong>Used for:</strong> Game data and images
              </p>
              <div className="credit-links">
                <Button label="npm Package" color="#E63946" href="https://www.npmjs.com/package/clash-of-clans-data" />
                <Button label="GitHub Repository" color="#333" href="https://github.com/chiefpansancolt/clash-of-clans-data" />
                <Button label="Maintainer" color="#c9972f" href="https://github.com/chiefpansancolt" />
                <Button label="Documentation" color="#4a8a3a" href="https://coc-data.chiefpansancolt.dev/" />
              </div>
              <p className="credit-disclaimer">
                ClashZone is an independent project and is not affiliated with or endorsed by the package's maintainer.
              </p>
            </div>
          </article>

          <article className="panel credit-feature credit-sand">
            <div>
              <h3>Clash of Clans Wiki</h3>
              <p>
                Thank you to the Clash of Clans Wiki and the community members who maintain it. The wiki provided
                images and visual references that assisted in developing ClashZone, and it remains a useful
                community-built place to look things up.
              </p>
              <p>
                <strong>Used for:</strong> Images and visual references
              </p>
              <div className="credit-links">
                <Button label="Wiki Website" color="#4a8a3a" href="https://clashofclans.fandom.com/" />
                <Button label="Wiki Community" color="#c9972f" href="https://clashofclans.fandom.com/wiki/Special:Community" />
              </div>
            </div>
          </article>

          <article className="panel credit-feature credit-sky">
            <div>
              <h3>Supercell Fan Kit</h3>
              <p>
                Thank you to Supercell for making official Fan Kit assets available to the fan community. These
                official images and visual assets are one of the image sources used in ClashZone, and having them
                offered for fan projects is genuinely appreciated.
              </p>
              <p>
                <strong>Used for:</strong> Official images and visual assets
              </p>
              <div className="credit-links">
                <Button label="Fan Kit" color="#4a8a3a" href="https://fankit.supercell.com/" />
                <Button label="Supercell Creators" color="#c9972f" href="https://creators.supercell.com/" />
                <Button label="Fan Content Policy" color="#333" href="https://supercell.com/en/fan-content-policy/" />
              </div>
              <p className="credit-disclaimer">
                This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan
                Content Policy: www.supercell.com/fan-content-policy.
              </p>
            </div>
          </article>

          <article className="panel credit-feature credit-rose">
            <div>
              <h3>ClashKing Assets</h3>
              <p>
                Thank you to ClashKing for providing the game assets and data resources used in ClashZone. Its assets
                site supplies both game images and game data, which support the pages that describe troops,
                buildings, and other game content.
              </p>
              <p>
                <strong>Used for:</strong> Images and game data
              </p>
              <div className="credit-links">
                <Button label="GitHub Repository" color="#333" href="https://github.com/ClashKingInc/ClashKingAssets" />
                <Button label="ClashKing Organization" color="#1C1C1C" href="https://github.com/ClashKingInc" />
                <Button label="ClashKing Website" color="#c9972f" href="https://clashk.ing/" />
                <Button label="Documentation" color="#4a8a3a" href="https://docs.clashk.ing/" />
              </div>
            </div>
          </article>

          <p className="credit-disclaimer">
            ClashZone is not affiliated with or endorsed by the Clash of Clans Wiki or ClashKing.
          </p>
        </div>
      </section>

      <PhotoBand
        compact
        image="/imgs/banners/Clan_Capital_2.webp"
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
                <h3 style={{ fontFamily: f.family }}>{f.name}</h3>
                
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
        <div className="page-section-inner page-section-inner-wide">
          <h2>Icons</h2>
          <div className="card-grid">
            <article className="panel font-card">
              <h3>Tech Stack Icons</h3>
              <p>
                Special thanks to Tech Stack Icons for making a wide range of recognizable technology icons available,
                helping showcase the tools and technologies used in ClashZone.
              </p>
              <div className="font-meta">
                <Button label="Website" color="#4a8a3a" href="https://www.tech-stack-icons.com/" />
                <Button label="Package" color="#E63946" href="https://www.npmjs.com/package/tech-stack-icons" />
              </div>
            </article>

            <article className="panel font-card">
              <h3>Lucide React</h3>
              <p>
                We appreciate the Lucide contributors for their continued work on an open-source icon library that
                helps bring clarity and visual consistency to ClashZone's interface.
              </p>
              <div className="font-meta">
                <Button label="Website" color="#4a8a3a" href="https://lucide.dev/" />
                <Button label="Github" color="#1C1C1C" href="https://github.com/lucide-icons/lucide" />
              </div>
            </article>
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
                The names, troops, buildings, artwork, and other game content shown on ClashZone remain the property
                of Supercell. They appear here only to display, identify, and discuss the game for fans, following the
                rules in Supercell's Fan Content Policy.
              </p>
              <p>
                That policy also asks fan projects not to suggest that Supercell sponsors, created, or endorses them,
                which is why we want to be clear about what ClashZone is and isn't.
              </p>
              <p>
                ClashZone is an independent, fan-made educational project and is not affiliated with, endorsed,
                sponsored, or specifically approved by Supercell.
              </p>
              <p>
                Because the game changes regularly, information on ClashZone may not always match the current version
                of Clash of Clans. For official information, please refer to the game itself.
              </p>
              <div className="credit-links">
                <Button label="Fan Content Policy" color="#333" href="https://supercell.com/en/fan-content-policy/" />
              </div>
            </div>
          </article>
        </div>
      </section>

      <SectionDivider from="var(--bg)" to="#111" />

      <Disclaimer />
    </main>
  )
}