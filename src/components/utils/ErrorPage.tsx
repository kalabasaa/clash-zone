import { Link } from 'react-router-dom'
import { Compass, Lock, ServerCrash, Wrench } from 'lucide-react'
import type { ComponentType } from 'react'
import PageHero from '../common/PageHero'
import Disclaimer from './Disclaimer'

type ErrorCode = 404 | 403 | 500 | 503

const errors: Record<
  ErrorCode,
  { title: string; text: string; Icon: ComponentType<{ className?: string; strokeWidth?: number }>; retry?: boolean }
> = {
  404: {
    title: 'Page Not Found',
    text: "This page doesn't exist, or it got moved. The link might be old or mistyped.",
    Icon: Compass,
  },
  403: {
    title: 'Access Denied',
    text: "You don't have permission to view this page.",
    Icon: Lock,
  },
  500: {
    title: 'Something Broke',
    text: 'Something went wrong on our end. Try again, and if it keeps happening, come back later.',
    Icon: ServerCrash,
    retry: true,
  },
  503: {
    title: 'Temporarily Unavailable',
    text: 'ClashZone is down for maintenance or overloaded right now. Give it a minute and try again.',
    Icon: Wrench,
    retry: true,
  },
}

export default function ErrorPage({ code = 404 }: { code?: ErrorCode }) {
  const { title, text, Icon, retry } = errors[code]

  return (
    <main className="page error-page">
      <PageHero title={`Error ${code}`} subtitle={title} image="/imgs/banners/cave.jpg" />

      <section className="page-section texture-dots">
        <div className="page-section-inner">
          <article className="panel error-card">
            <Icon className="tech-watermark tech-watermark-lucide error-watermark" strokeWidth={1.5} />
            <span className="error-code">{code}</span>
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="error-actions">
              <Link className="game-btn" to="/">Back to Home</Link>
              <Link className="game-btn" style={{ ['--btn-color' as string]: '#4a8a3a' }} to="/army">
                Browse Army
              </Link>
              {retry && (
                <button
                  type="button"
                  className="game-btn"
                  style={{ ['--btn-color' as string]: '#c9972f' }}
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              )}
            </div>
          </article>
        </div>
      </section>

      <Disclaimer />
    </main>
  )
}