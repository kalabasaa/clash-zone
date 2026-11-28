import type { ReactNode, CSSProperties } from 'react'

type Props = {
  label: string
  color?: string
  icon?: ReactNode
  href?: string
  onClick?: () => void
}

export default function Botton({ label, color, icon, href, onClick }: Props) {
  const style = color ? ({ '--btn-color': color } as CSSProperties) : undefined
  const content = (
    <>
      {icon && <span className="game-btn-icon">{icon}</span>}
      <span className="game-btn-label">{label}</span>
    </>
  )

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        className="game-btn"
        style={style}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className="game-btn" style={style} onClick={onClick}>
      {content}
    </button>
  )
}