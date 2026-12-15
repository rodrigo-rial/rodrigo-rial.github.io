import { skillGroups } from '../../data/skills.js'
import Icon from '../ui/icon.jsx'

const skillIcons = {
  Frontend: {
    React: 'react',
    HTML5: 'html',
    CSS3: 'css',
    JavaScript: 'javascript',
    'Tailwind CSS': 'tailwind',
  },
  Backend: {
    Python: 'python',
    'Django REST Framework': 'django',
    'PostgreSQL / SQL': 'postgre',
    'REST APIs': 'rest-api',
  },
  DevOps: {
    'Git / GitHub': 'git',
    Docker: 'docker',
    Bash: 'bash',
    AWS: 'aws',
  },
}

export default function Skills() {
  return (
    <section id="habilidades" className="scroll-mt-20 border-t border-line py-12">
      <h2 className="mb-6 font-serif text-3xl">Mi stack</h2>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => {
          const icons = skillIcons[group.name]

          if (icons) {
            return (
              <div
                key={group.name}
                className="rounded-2xl border border-line bg-[#145D84]/25 p-5 shadow-md backdrop-blur-sm"
              >
                <h3 className="mb-4 text-center text-lg font-medium">{group.name}</h3>
                <ul className="grid grid-cols-2 gap-3">
                  {group.items.map((item, index) => {
                    const isLastOrphan = group.items.length % 2 === 1 && index === group.items.length - 1

                    return (
                      <li
                        key={item}
                        className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-[#145D84]/30 p-4 text-center shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-accent/50 hover:bg-[#145D84]/50 ${
                          isLastOrphan ? 'col-span-2 w-[calc(50%_-_0.375rem)] justify-self-center' : ''
                        }`}
                      >
                        <Icon name={icons[item]} size={32} className="text-accent" />
                        <span className="text-sm text-white">{item}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          }

          return (
            <div
              key={group.name}
              className="rounded-2xl border border-accent/30 bg-[#145D84]/40 p-6 shadow-lg backdrop-blur-md md:col-span-2 xl:col-span-3"
            >
              <h3 className="mb-4 text-center text-xl font-medium">{group.name}</h3>
              <ul className="grid gap-x-6 gap-y-3 text-muted sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}