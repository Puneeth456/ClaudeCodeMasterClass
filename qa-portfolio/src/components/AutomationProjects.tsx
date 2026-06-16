import { automationProjects } from '../data/portfolio';

export function AutomationProjects() {
  return (
    <section id="automation" className="py-24 max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="section-title">Automation Frameworks</h2>
        <p className="section-subtitle">Production-grade test automation repositories</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {automationProjects.map((project) => (
          <div key={project.title} className="card flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold"
                style={{
                  background: project.color === 'cyan' ? 'rgba(2,132,199,0.1)' : 'rgba(124,58,237,0.1)',
                  color: project.color === 'cyan' ? '#0284c7' : '#7c3aed',
                }}
              >
                {project.color === 'cyan' ? '🎭' : '☕'}
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-sky-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <h3 className="font-bold text-slate-900 mb-2">{project.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-1 rounded border"
                  style={{
                    borderColor: project.color === 'cyan' ? 'rgba(2,132,199,0.3)' : 'rgba(124,58,237,0.3)',
                    color: project.color === 'cyan' ? '#0284c7' : '#7c3aed',
                    background: project.color === 'cyan' ? 'rgba(2,132,199,0.05)' : 'rgba(124,58,237,0.05)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
