type Props = { from: string; to: string }

export default function SectionDivider({ from, to }: Props) {
  return (
    <svg className="section-divider" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="1440" height="60" fill={to} />
      <g fill={from}>
        <rect x="0" y="0" width="110" height="20" />
        <rect x="110" y="0" width="95" height="36" />
        <rect x="205" y="0" width="150" height="12" />
        <rect x="355" y="0" width="100" height="42" />
        <rect x="455" y="0" width="165" height="24" />
        <rect x="620" y="0" width="115" height="32" />
        <rect x="735" y="0" width="130" height="16" />
        <rect x="865" y="0" width="95" height="40" />
        <rect x="960" y="0" width="150" height="22" />
        <rect x="1110" y="0" width="120" height="34" />
        <rect x="1230" y="0" width="100" height="14" />
        <rect x="1330" y="0" width="110" height="28" />
      </g>
    </svg>
  )
}