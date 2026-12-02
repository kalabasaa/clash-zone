import type { ReactNode } from 'react'

type BaseCardProps = {
  children: ReactNode
  className?: string
  isPlaceholder?: boolean
}


export default function BaseCard({ children, className = '', isPlaceholder = false }: BaseCardProps) {
  return (
    <article className={`base-card ${isPlaceholder ? 'is-placeholder' : ''} ${className}`.trim()}>
      {isPlaceholder && <span className="base-card-flag">Sample</span>}
      {children}
    </article>
  )
}
