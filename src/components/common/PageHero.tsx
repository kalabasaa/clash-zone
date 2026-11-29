import { useEffect, useRef } from 'react'

type Props = {
  title: string
  subtitle?: string
  image: string
}

export default function PageHero({ title, subtitle, image }: Props) {
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let ticking = false

    const update = () => {
      if (bannerRef.current) {
        const rect = bannerRef.current.getBoundingClientRect()
        const scrolled = Math.max(0, -rect.top)
        bannerRef.current.style.setProperty('--scroll', `${scrolled}px`)
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="page-banner" ref={bannerRef} style={{ backgroundImage: `url(${image})` }}>
      <div className="page-banner-overlay">
        <h1>{title}</h1>
        {subtitle && <p className="subtext">{subtitle}</p>}
      </div>
    </div>
  )
}