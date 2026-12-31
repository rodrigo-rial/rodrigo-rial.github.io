import { useEffect, useRef } from 'react'
import ImageGallery  from './imageGallery'

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if(!dialog) return
    
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  if (!project) return null

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current.close()
      }}
      className="fixed top-1/2 left-1/2 m-0 max-h-[90vh] w-[min(92vw,48rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/15 bg-[#082344] p-0 text-ink shadow-2xl backdrop:bg-black/70"
    >
      <div className="p-5 sm:p-8">
        <header className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Proyecto</p>
            <h3 className="font-serif text-3xl font-semibold sm:text-4xl">{project.name}</h3>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            aria-label="Cerrar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-muted transition hover:border-accent hover:text-white"
          >
            ✕
          </button>
        </header>

        <div className="mb-7 overflow-hidden rounded-xl border border-white/10 bg-[#061B35]/70 p-2">
          <ImageGallery images={project.images} alt={project.name} expanded />
        </div>

        <div className="space-y-5">
          <section className="rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Problema</h4>
            <p className="leading-relaxed text-muted">{project.problem}</p>
          </section>

          <section className="rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Mi rol</h4>
            <p className="leading-relaxed text-muted">{project.role}</p>
          </section>

          {project.analysis?.length > 0 && (
            <section className="rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">Análisis</h4>
              <ul className="space-y-3">
                {project.analysis.map((item, index) => (
                  <li key={index} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.stack?.length > 0 && (
            <section>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">Tecnologías</h4>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {project.repo && (
          <footer className="mt-7 border-t border-white/10 pt-5">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B5479] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0D668E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Ver código <span aria-hidden="true">↗</span>
            </a>
          </footer>
        )}
      </div>
    </dialog>
  )
}