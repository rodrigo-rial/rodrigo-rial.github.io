import { useEffect, useRef, useState } from 'react'

export default function ImageGallery({ images, alt, onImageClick, initialIndex = 0, expanded = false }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(initialIndex)

  useEffect(() => {
    const track = trackRef.current
    if (!track || initialIndex === 0) return

    const frame = requestAnimationFrame(() => {
      track.scrollTo({ left: initialIndex * track.clientWidth })
    })
    return () => cancelAnimationFrame(frame)
  }, [initialIndex])

  const handleScroll = () => {
    const track = trackRef.current
    if (!track) return
    setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  const goTo = (i) => {
    const track = trackRef.current
    if (!track) return
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' })
  }

  const isFirst = index === 0
  const isLast = index === images.length - 1

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto rounded [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => {
          const image = (
            <img
              key={src}
              src={src}
              alt={`${alt} (${i + 1} de ${images.length})`}
              loading="lazy"
              className={expanded
                ? 'max-h-[75vh] w-full flex-none snap-center object-contain'
                : 'aspect-video w-full flex-none snap-center object-cover'}
            />
          )

          return onImageClick ? (
            <button
              key={src}
              type="button"
              onClick={() => onImageClick(i)}
              aria-label={`Ampliar ${alt}, imagen ${i + 1}`}
              className="w-full flex-none snap-center cursor-pointer border-0 bg-transparent p-0"
            >
              {image}
            </button>
          ) : (
            image
          )
        })}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={isFirst}
            aria-label="Imagen anterior"
            className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-[#071A3D]/80 px-2 py-1 text-white disabled:opacity-30"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={isLast}
            aria-label="Imagen siguiente"
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-[#071A3D]/80 px-2 py-1 text-white disabled:opacity-30"
          >
            ›
          </button>

          <div className="mt-2 flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a la imagen ${i + 1}`}
                aria-current={i === index}
                className={`h-2 w-2 rounded-full ${i === index ? 'bg-accent' : 'bg-line'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}