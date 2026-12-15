import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Datos del formulario:', form) // reemplazar luego por Formspree o similar
  }

  return (
    <section id="contacto" className="scroll-mt-20 border-t border-line py-12">
      <h2 className="mb-6 text-3xl font-serif">Contacto</h2>
      <h3 className="mb-6 text 3xl font-serif">¿Querés saber más de mi o tenés alguna consulta?</h3>
      <form onSubmit={handleSubmit} className="flex max-w-lg flex-col gap-4">
        <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" required className="rounded border border-line bg-white/10 p-2 text-ink placeholder:text-muted" />
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Correo electrónico" required className="rounded border border-line bg-white/10 p-2 text-ink placeholder:text-muted" />
        <textarea name="mensaje" value={form.mensaje} onChange={handleChange} rows="4" placeholder="Mensaje" required className="rounded border border-line bg-white/10 p-2 text-ink placeholder:text-muted" />
        <button type="submit" className="rounded-md bg-[#0B5479] px-4 py-2 text-white hover:bg-[#073B60]">Enviar mensaje</button>
      </form>
    </section>
  )
}