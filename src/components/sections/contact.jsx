import { useState } from 'react'

const email = ['rialrodrigo02', 'gmail.com'].join('@')

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Mail copiado')
    } catch {
      setCopyStatus('No se pudo copiar el mail. Seleccionalo y copialo manualmente.')
    }
  }

  return (
    <section id="contacto" className="scroll-mt-20 border-t border-line py-12">
      <h2 className="mb-6 text-3xl font-serif">Contacto</h2>
      <div className="max-w-2xl rounded-2xl border border-white/15 bg-[#0A2A4D]/70 p-6 shadow-lg backdrop-blur-sm sm:p-8">
        <h3 className="text-xl font-serif leading-snug sm:text-2xl">
          ¿Querés saber más de mi o tenés alguna consulta?
        </h3>
        <p className="mt-5 text-sm text-muted">Escribime:</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${email}`}
            className="break-all text-base font-medium text-white underline decoration-white/40 underline-offset-4 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copiar correo electrónico"
            title="Copiar correo electrónico"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0B5479] text-white shadow-md transition hover:bg-[#0D668E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="#FFFFFF"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            >
              <rect x="8" y="8" width="12" height="13" rx="2" />
              <path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" />
            </svg>
          </button>
        </div>
        <p className="mt-3 min-h-5 text-sm text-accent" role="status" aria-live="polite">
          {copyStatus}
        </p>
      </div>
    </section>
  )
}
