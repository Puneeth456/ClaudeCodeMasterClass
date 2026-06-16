import { profile } from '../data/portfolio';

const expertise = [
  { icon: '🤖', title: 'AI-Native Testing', desc: 'Building AI agents for self-healing tests, RCA bots, and LLM evaluation systems.' },
  { icon: '🎭', title: 'Playwright Expert', desc: '8-layer TypeScript framework with fixtures, API mocking, multi-browser and mobile testing.' },
  { icon: '☕', title: 'Selenium Architect', desc: 'Enterprise Java framework with ThreadLocal drivers, Allure reports, and Selenoid Docker grid.' },
  { icon: '📱', title: 'Open Source & Community', desc: 'Publishing QA automation frameworks and AI testing tools on GitHub. Active contributor to the testing community.' },
];

export function About() {
  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">QA Architect building the future of AI-powered testing</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <p className="text-slate-600 text-lg leading-relaxed mb-6">
            With <span className="text-sky-600 font-semibold">8+ years in QA</span>, I've evolved from manual testing to building AI-native testing tools and enterprise automation frameworks.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed mb-6">
            I've built production AI tools like <span className="text-violet-600 font-semibold">dflaky.com</span>, <span className="text-violet-600 font-semibold">evaldog.com</span>, and <span className="text-violet-600 font-semibold">QASKILLS.SH</span> — platforms used by QA teams to improve test reliability and LLM evaluation quality.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed">
            I build and share at the intersection of <span className="text-sky-600 font-semibold">AI and Software Testing</span> — through open-source repositories and production tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {expertise.map((item) => (
            <div key={item.title} className="card flex gap-4">
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <div>
                <h3 className="text-slate-900 font-semibold mb-1">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social links */}
      <div className="flex flex-wrap justify-center gap-4">
        {[
          { label: '🐙 GitHub', url: profile.githubUrl },
          { label: '💼 LinkedIn', url: profile.linkedin },
          { label: '📧 Email', url: `mailto:${profile.email}` },
        ].map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tag border-slate-200 text-slate-500 hover:border-sky-400 hover:text-sky-600 bg-white shadow-sm hover:shadow transition-all px-4 py-2 text-sm font-medium"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
