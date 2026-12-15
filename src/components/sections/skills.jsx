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
      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group) => {
          const icons = skillIcons[group.name]

          return (
            <div key={group.name}>
              <h3 className="mb-3 font-medium">{group.name}</h3>
              {icons ? (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-[#145D84]/30 p-4 text-center shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-accent/50 hover:bg-[#145D84]/50"
                    >
                      <Icon name={icons[item]} size={36} className="text-accent" />
                      <span className="text-sm text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-1 text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}