import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'

const scrim: CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 100000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
  background: 'rgba(0, 0, 0, 0.6)',
}

const dialog: CSSProperties = {
  position: 'relative',
  width: '100%',
  maxWidth: 420,
  padding: '36px 28px 28px',
  borderRadius: 14,
  background: '#fff',
  color: '#1c1c1c',
  textAlign: 'center',
  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35)',
}

const closeBtn: CSSProperties = {
  position: 'absolute',
  top: 10,
  right: 10,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 28,
  height: 28,
  padding: 0,
  border: 'none',
  borderRadius: 0,
  background: 'none',
  color: 'inherit',
  cursor: 'pointer',
}

const actions: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 10,
}

export function HomeSearch() {
  const [value, setValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setIsOpen(true)
  }

  return (
    <>
      <form className="search-bar" onSubmit={handleSubmit} role="search">
        <Search size={16} className="search-bar-icon" />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search troops, heroes, spells, structures..."
          aria-label="Search"
          enterKeyHint="search"
        />
      </form>

      {isOpen &&
        createPortal(
          <div style={scrim} onClick={() => setIsOpen(false)}>
            <div
              style={dialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="soon-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button ref={closeRef} type="button" style={closeBtn} onClick={() => setIsOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
              <h2 id="soon-title" style={{ margin: '0 0 8px', fontSize: '1.4rem' }}>
                Search is coming soon
              </h2>
              <p style={{ margin: '0 0 20px', lineHeight: 1.5 }}>
                The dev are still working on this feature. It isn't ready yet, so keep exploring in the meantime.
              </p>
              <div style={actions}>
                <Link className="hero-cta hero-cta-dark" to="/army" style={{ textAlign: 'center' }} onClick={() => setIsOpen(false)}>
                  Explore the army
                </Link>
                <Link className="hero-cta hero-cta-dark" to="/structures" style={{ textAlign: 'center' }} onClick={() => setIsOpen(false)}>
                  Explore structures
                </Link>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}

export default HomeSearch