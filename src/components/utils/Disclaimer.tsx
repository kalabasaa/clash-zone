import Button from '../common/Button'

type DisclaimerProps = {
  title?: string
  id?: string
}

const links = [
  { label: 'Official Website', href: 'https://clashofclans.com/', color: '#c9972f' },
  { label: 'Supercell', href: 'https://supercell.com/', color: '#333' },
  { label: 'Supercell Support', href: 'https://support.supercell.com/', color: '#4a8a3a' },
]

const stores = [
  {
    label: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.supercell.clashofclans',
    color: '#01875f',
  },
  {
    label: 'App Store',
    href: 'https://apps.apple.com/app/clash-of-clans/id529479190',
    color: '#1c7ed6',
  },
]

export default function Disclaimer({ title, id }: DisclaimerProps) {
  return (
    <div className="disclaimer" id={id}>
      <div className="disclaimer-inner">
        { <h2>Disclaimer</h2>}

        <div className="disclaimer-cols">
          <div className="disclaimer-text">
            <p>
              ClashZone is an independent, fan-made project and is not affiliated with, endorsed by, sponsored by, or
              officially connected to Supercell.
            </p>
            <p>
              Clash of Clans and all related game assets, names, characters, and trademarks are the property of
              Supercell.
            </p>
          </div>

          <div className="disclaimer-side">
            <p className="disclaimer-label">For official Clash of Clans information, visit:</p>
            <div className="disclaimer-links">
              {links.map((l) => (
                <Button key={l.href} label={l.label} color={l.color} href={l.href} />
              ))}
            </div>

            <p className="disclaimer-label">Get the game:</p>
            <div className="disclaimer-links">
              {stores.map((s) => (
                <Button key={s.href} label={s.label} color={s.color} href={s.href} />
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </div>
  )
}