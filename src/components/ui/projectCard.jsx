import ImageGallery from './imageGallery.jsx'

export default function ProjectCard({ project, onOpen, onGalleryOpen }) {
  return (
    <article className="rounded-lg border border-line bg-[#0A2A4D]/80 p-5 shadow-sm backdrop-blur-sm">
      <ImageGallery
        images={project.images}
        alt={`Captura de ${project.name}`}
        onImageClick={onGalleryOpen}
      />
      <h3 className="mt-4 text-xl font-semibold">{project.name}</h3>
      <p className="mt-1 text-muted">{project.summary}</p>
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onOpen}
          className="cursor-pointer rounded-md bg-[#0B5479] px-4 py-2 text-sm text-white hover:bg-[#073B60]"
        >
          Ver más
        </button>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline"
          >
            Ver código
          </a>
        )}
      </div>
    </article>
  )
}