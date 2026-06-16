import { aiTools, cicdTools } from '../data/portfolio';

export function AITools() {
  return (
    <section id="tools" className="py-24 max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="section-title">AI Testing Tools</h2>
        <p className="section-subtitle">Production tools I've built for the QA community</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {aiTools.map((tool) => (
          <div key={tool.title} className="card relative">
            <span
              className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full font-medium ${
                tool.badge === 'Live Product'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-sky-50 text-sky-700 border border-sky-200'
              }`}
            >
              {tool.badge === 'Live Product' ? '🟢 ' : '🔵 '}{tool.badge}
            </span>

            <div className="text-3xl mb-3">{tool.icon}</div>
            <h3 className="font-bold text-slate-900 mb-2">{tool.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">{tool.description}</p>

            {tool.url && (
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-600 text-sm font-medium hover:underline"
              >
                Visit site
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        ))}
      </div>

      {/* CI/CD */}
      <div className="card">
        <h3 className="font-bold text-slate-900 mb-6 text-xl">CI/CD & DevOps</h3>
        <div className="flex flex-wrap gap-4">
          {cicdTools.map((tool) => (
            <div key={tool.name} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2">
              <span>{tool.icon}</span>
              <span className="text-slate-700 text-sm font-medium">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
