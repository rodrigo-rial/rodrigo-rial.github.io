const links = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#habilidades', label: 'Mi stack' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Nav() {
  return (
    <nav aria-label="Principal">
      <ul className="flex flex-wrap justify-end gap-x-6 gap-y-2 text-sm text-muted">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}