import { Link } from '../router'

export function Logo({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="brand" aria-label="Sakhicycle home">
      <img className="brand-mark-image" src="/sakhicycle-logo.png" alt="" aria-hidden="true" />
      <span>Sakhicycle</span>
    </Link>
  )
}
