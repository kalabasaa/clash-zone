import type { ReactNode, CSSProperties } from 'react'

type Props = {
  label: string
  color?: string
  icon?: ReactNode
  iconEnd?: ReactNode
  href?: string
  onClick?: () => void
  ariaLabel?: string
  ariaExpanded?: boolean
  ariaHasPopup?: 'listbox' | 'menu' | 'dialog'
}

export default function Button({ label, color, icon, iconEnd, href, onClick, ariaLabel, ariaExpanded, ariaHasPopup }: Props) {
  const style = color ? ({ '--btn-color': color } as CSSProperties) : undefined
  const content = (
    <>
      {icon && <span className="game-btn-icon">{icon}</span>}
      <span className="game-btn-label">{label}</span>
      {iconEnd}
    </>
  )

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        className="game-btn"
        style={style}
        href={href}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      className="game-btn"
      style={style}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
    >
      {content}
    </button>
  )
}