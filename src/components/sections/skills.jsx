import { skillGroups } from '../../data/skills.js'

export default function Skills() {
  return (
    <section id="habilidades" className="scroll-mt-20 py-12">
      <h2 className="mb-6 font-serif text-3xl">Mi stack</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.name}>
            <h3 className="mb-2 font-medium">{group.name}</h3>
            <ul className="space-y-1 text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}