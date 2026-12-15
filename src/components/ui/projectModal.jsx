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
      className="fixed top-1/2 left-1/2 m-0 max-h-[90vh] w-[min(90vw,40rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-line bg-[#0A2A4D] p-0 text-ink shadow-xl backdrop:bg-black/50"
    >
      <div className="p-6">
        <div className="flex items-start justify-between">
          <h3 className="text-2xl font-semibold">{project.name}</h3>
          <button type="button" onClick={() => dialogRef.current.close()} aria-label="Cerrar">✕</button>
        </div>
        <div className="my-4">
            <ImageGallery images={project.images} alt={project.name} />
        </div>
        <p><strong>Problema:</strong> {project.problem}</p>
        <p className="mt-2"><strong>Mi rol:</strong> {project.role}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-sm border border-line px-2 py-0.5 text-sm">{s}</li>
          ))}
        </ul>
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline">
          Ver repositorio
        </a>
      </div>
    </dialog>
  )
}