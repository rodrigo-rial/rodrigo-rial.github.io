import Icon from '../ui/icon.jsx'
import Nav from './nav.jsx'
import { profile } from '../../data/profile.js'

export default function Header() {
  return (
    <>
      <div id="top" className="sticky top-0 z-50 border-b border-white/10 bg-[#071A3D]/80 shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
          <span className="inline-flex font-serif text-2xl font-light italic tracking-widest text-white">
            RR
          </span>
          <Nav />
        </div>
      </div>

      <header className="mx-auto max-w-4xl px-6 pt-10 pb-6">
        <div className="rounded-2xl border border-white/15 bg-[#145D84]/45 p-6 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between gap-6">
            <div className="min-w-0">
              <h1 className="font-serif text-4xl">{profile.name}</h1>
              <p className="mt-1 text-muted">{profile.title}</p>
              <div className="mt-4 flex gap-4 text-ink">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="Ir a GitHub" className="inline-flex transition-transform hover:scale-105 hover:text-accent">
                  <Icon name="github" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="Ir a LinkedIn" className="inline-flex transition-transform hover:scale-105 hover:text-accent">
                  <Icon name="linkedin" />
                </a>
                <a href={profile.cvUrl} download aria-label="Descargar CV" title="Descargar CV" className="inline-flex transition-transform hover:scale-105 hover:text-accent">
                  <Icon name="cv" />
                </a>
              </div>
            </div>

            <div className="relative mr-3 h-36 w-36 shrink-0 sm:h-44 sm:w-44">
              <div aria-hidden="true" className="absolute inset-1 rounded-full bg-[#72DDF7]/45 blur-xl" />
              <img
                src="/assets/img/perfil.webp"
                alt={`Foto de ${profile.name}`}
                className="relative z-10 h-full w-full rounded-full object-cover ring-1 ring-white/40"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-xs text-muted sm:text-sm">
              Ingeniería en Sistemas de Información · UTN ·
              <br />
              Habilitación para Analista Desarrollador Universitario en Sistemas
            </p>
            <div className="mr-3 flex w-36 shrink-0 justify-center self-end sm:w-44">
              <a
                href={profile.cvUrl}
                download
                className="inline-flex cursor-pointer whitespace-nowrap rounded-lg bg-[#073B60] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0B5479] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Descargar CV
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}