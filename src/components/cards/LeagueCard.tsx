type Props = { name: string; image: string }

export default function LeagueCard({ name, image }: Props) {
  return (
    <article className="league-card">
      <img src={image} alt="" loading="lazy" />
      <h3>{name}</h3>
    </article>
  )
}