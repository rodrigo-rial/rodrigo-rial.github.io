import { profile } from '../../data/profile.js'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-4xl px-6 py-8 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  )
}