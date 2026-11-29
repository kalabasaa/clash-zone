import type { ReactNode } from 'react'

type BaseCardProps = {
  children: ReactNode
  className?: string
  /** Marks content that is temporary sample data rather than verified game data. */
  isPlaceholder?: boolean
}

/** Plain surface used by the Guides cards. Specific cards add their own layout through `className`. */
export default function BaseCard({ children, className = '', isPlaceholder = false }: BaseCardProps) {
  return (
    <article className={`base-card ${isPlaceholder ? 'is-placeholder' : ''} ${className}`.trim()}>
      {isPlaceholder && <span className="base-card-flag">Sample</span>}
      {children}
    </article>
  )
}
