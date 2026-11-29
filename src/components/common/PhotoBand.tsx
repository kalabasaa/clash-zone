import type { ReactNode } from 'react'

type Props = {
  image: string
  title?: string
  titleId?: string
  text?: string
  quote?: string
  badge?: ReactNode
  compact?: boolean
  children?: ReactNode
}

export default function PhotoBand({ image, title, titleId, text, quote, badge, compact = false, children }: Props) {
  return (
    <section className={`photo-band ${compact ? 'photo-band-compact' : ''}`} style={{ backgroundImage: `url("${image}")` }}>
      {badge && <div className="photo-band-badge">{badge}</div>}
      <div className="photo-band-inner">
        {title && <h2 id={titleId}>{title}</h2>}
        {text && <p>{text}</p>}
        {quote && <blockquote className="photo-band-quote">{quote}</blockquote>}
        {children}
      </div>
    </section>
  )
}