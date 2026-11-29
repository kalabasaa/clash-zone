import { Link } from 'react-router-dom'

type Props = { label: string; icon: string; to: string }

export default function IconCard({ label, icon, to }: Props) {
  return (
    <Link to={to} className="icon-card">
      <img src={icon} alt="" loading="lazy" />
      <span>{label}</span>
    </Link>
  )
}