import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong className="footer-logo">clashzone</strong>
        <p>A fan-made Clash of Clans encyclopedia.</p>
      </div>
      <nav aria-label="Footer">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/about">About</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/credits">Credits</Link>
      </nav>
      <small>
        ClashZone is a fan-made project and is not affiliated with or endorsed by Supercell. Clash of Clans and all related
        content are trademarks of Supercell.
      </small>
    </footer>
  )
}