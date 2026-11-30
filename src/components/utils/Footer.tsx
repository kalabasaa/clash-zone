import { Link } from 'react-router-dom'
import { EmailIcon, FacebookIcon, GithubIcon, PortfolioIcon } from '../common/SocialIcons'

const exploreLinks = [
  { to: '/', label: 'Home' },
  { to: '/army', label: 'Army' },
  { to: '/structures', label: 'Structures' },
  { to: '/guides', label: 'guides' },
  { to: '/about', label: 'About' },
  { to: '/credits', label: 'Credits' },
]

const socialLinks = [
  { label: 'GitHub Profile', href: 'https://github.com/kalabasaa', icon: <GithubIcon /> },
  { label: 'Portfolio', href: 'https://reniertambogon.vercel.app', icon: <PortfolioIcon /> },
  { label: 'Facebook', href: 'https://www.facebook.com/renierjhon.tambogon', icon: <FacebookIcon /> },
  { label: 'Email', href: 'mailto:renierrtambogon@gmail.com', icon: <EmailIcon /> },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <strong className="footer-logo">ClashZone</strong>
          <p>A fan-made Clash of Clans reference site.</p>
        </div>

        <nav className="footer-explore" aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {exploreLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="footer-dev">
          <h2>Developer</h2>
          <p className="footer-dev-name">Jhon Renier Tambogon</p>
          <p>Creator of ClashZone.</p>
        </section>

        <section className="footer-social">
          <h2>Socials and Contact</h2>
          <ul>
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {s.icon}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="footer-project">
          <h2>Project</h2>
          <ul>
            <li>
              <a href="https://github.com/kalabasaa/clash-zone" target="_blank" rel="noreferrer">
                <GithubIcon />
                GitHub Repository
              </a>
            </li>
          </ul>
        </section>

        <section className="footer-credits">
          <h2>Credits</h2>
          <p>
            Data sources, images, and fonts are listed on the <Link to="/credits">Credits page</Link>.
          </p>
        </section>
      </div>

      <div className="footer-bottom">
        <section className="footer-disclaimer">
          <h2>Disclaimer</h2>
          <p>
            ClashZone is an independent fan-made site, not affiliated with or endorsed by Supercell. All game names,
            images, and trademarks belong to their owners.
          </p>
        </section>

        <div className="footer-legal">
          <small>&copy; 2026 ClashZone. All rights reserved.</small>
          <span>
            <Link to="/about#terms">Terms</Link>
            <Link to="/about#privacy">Privacy</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}