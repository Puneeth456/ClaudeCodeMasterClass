import { aiAgentProjects } from '../data/portfolio';

export function AIAgents() {
  return (
    <section id="agents" className="py-24 section-alt">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">AI Agents & Bots</h2>
          <p className="section-subtitle">Built AI agents solving real QA problems</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiAgentProjects.map((project) => (
            <div key={project.title} className="card group">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{project.icon}</span>
                <h3 className="font-bold text-slate-900">{project.title}</h3>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded bg-slate-50 border border-slate-200 text-slate-600 group-hover:border-violet-300 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
