import { useState } from 'react'
import { projects } from '../../data/projects.js'
import ProjectCard from '../ui/projectCard.jsx'
import ProjectModal from '../ui/projectModal.jsx'
import GalleryModal from '../ui/galleryModal.jsx'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedGallery, setSelectedGallery] = useState(null)

  return (
    <section id="proyectos" className="scroll-mt-20 border-t border-line py-12">
      <h2 className="mb-6 text-3xl font-serif">Proyectos</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            onOpen={() => setSelectedProject(p)}
            onGalleryOpen={(index) => setSelectedGallery({ project: p, index })}
          />
        ))}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <GalleryModal gallery={selectedGallery} onClose={() => setSelectedGallery(null)} />
    </section>
  )
}