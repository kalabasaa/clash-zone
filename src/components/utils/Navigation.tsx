import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/army', label: 'Army' },
  { to: '/structures', label: 'Structures' },
  { to: '/about', label: 'About' },
  { to: '/credits', label: 'Credits' },
]

const SOLID_NAV_PATHS = ['/army', '/structures']

export default function Navigation() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isSolid = SOLID_NAV_PATHS.includes(pathname.toLowerCase())

  return (
    <header className={`nav ${isSolid ? 'nav-solid' : ''} ${isOpen ? 'is-open' : ''}`}>
      <NavLink to="/" end className="nav-logo">
        clashzone
      </NavLink>

      <button
        type="button"
        className="nav-toggle"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="main-nav"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav id="main-nav" className="nav-menu" aria-label="Main">
        <ul>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}