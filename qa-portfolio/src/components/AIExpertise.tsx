import { aiKeywords } from '../data/portfolio';

export function AIExpertise() {
  return (
    <section id="ai" className="py-24 section-alt">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">AI Expertise</h2>
          <p className="section-subtitle">AI-native testing technologies I work with daily</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {aiKeywords.map((kw) => (
            <div
              key={kw.label}
              className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm rounded-full px-5 py-2.5 hover:border-sky-400 hover:shadow-md transition-all cursor-default group"
            >
              <span className="text-xl">{kw.icon}</span>
              <span className="text-slate-700 font-medium group-hover:text-sky-600 transition-colors">
                {kw.label}
              </span>
            </div>
          ))}
        </div>

        {/* Stack highlights */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'AI Agent Frameworks',
              items: ['CrewAI', 'LangChain', 'LangGraph', 'LangFlow', 'N8N', 'AutoGen'],
              color: '#0284c7',
            },
            {
              title: 'LLM & RAG',
              items: ['GPT-4o', 'Claude', 'RAG Pipelines', 'Knowledge Graphs', 'Deepeval', 'Promptfoo'],
              color: '#7c3aed',
            },
            {
              title: 'AI in Testing',
              items: ['Self-Healing Tests', 'RCA Bots', 'Visual AI', 'Flaky Detection', 'Test Generation', 'LLM Evals'],
              color: '#0284c7',
            },
          ].map((group) => (
            <div key={group.title} className="card">
              <h3 className="font-bold mb-4" style={{ color: group.color }}>{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-600">
                    {item}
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
