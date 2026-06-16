import { profile } from '../data/portfolio';

export function Contact() {
  return (
    <section id="contact" className="py-24 max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="section-title">Let's Connect</h2>
        <p className="section-subtitle">Open to senior QA / Automation / AI Testing roles</p>
      </div>

      <div className="max-w-2xl mx-auto card text-center shadow-md">
        <div className="text-5xl mb-6">👋</div>
        <h3 className="text-2xl font-bold text-slate-900 mb-4">{profile.name}</h3>
        <p className="text-slate-500 mb-4 leading-relaxed">
          QA Engineer with 8+ years of experience. Expert in Playwright, Selenium, and AI-powered testing.
          Building reliable automation frameworks and intelligent testing platforms.
        </p>
        <p className="text-slate-500 mb-8">
          📧 <a href={`mailto:${profile.email}`} className="text-sky-600 hover:underline font-medium">{profile.email}</a>
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            🐙 GitHub Profile
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
            💼 LinkedIn
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'dflaky.com', url: 'https://dflaky.com', icon: '🎯' },
            { label: 'evaldog.com', url: 'https://evaldog.com', icon: '🐕' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-600 hover:border-sky-300 hover:text-sky-600 transition-all text-sm font-medium"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
