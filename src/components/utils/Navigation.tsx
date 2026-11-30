import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/army', label: 'Army' },
  { to: '/structures', label: 'Structures' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/credits', label: 'Credits' },
]

const SOLID_NAV_PATHS = ['/army', '/structures']
const MOBILE_BREAKPOINT = 768

export default function Navigation() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setIsOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [isOpen])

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
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      <button type="button" className="nav-scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setIsOpen(false)} />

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