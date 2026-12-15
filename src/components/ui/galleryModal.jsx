import { useEffect, useRef } from 'react'
import ImageGallery from './imageGallery.jsx'

export default function GalleryModal({ gallery, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (gallery && !dialog.open) dialog.showModal()
    if (!gallery && dialog.open) dialog.close()
  }, [gallery])

  if (!gallery) return null

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current.close()
      }}
      className="fixed top-1/2 left-1/2 m-0 max-h-[90vh] w-[min(95vw,72rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-line bg-[#0A2A4D] p-0 text-ink shadow-xl backdrop:bg-black/70"
    >
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{gallery.project.name}</h3>
          <button type="button" onClick={() => dialogRef.current.close()} aria-label="Cerrar galería">
            ✕
          </button>
        </div>
        <ImageGallery
          images={gallery.project.images}
          alt={`Captura de ${gallery.project.name}`}
          initialIndex={gallery.index}
          expanded
        />
      </div>
    </dialog>
  )
}
