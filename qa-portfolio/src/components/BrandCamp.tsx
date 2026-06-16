import { GitHubCalendar } from 'react-github-calendar';
import { profile } from '../data/portfolio';

export function BrandCamp() {
  return (
    <section id="brandcamp" className="py-24 section-alt">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Brand Camp</h2>
          <p className="section-subtitle">Daily coding activity & community presence</p>
        </div>

        {/* GitHub Contribution Calendar */}
        <div className="card mb-8">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span>🟩</span> GitHub Contribution Calendar
          </h3>
          <div className="overflow-x-auto">
            <GitHubCalendar
              username={profile.github}
              colorScheme="light"
              theme={{
                light: ['#f0f9ff', '#bae6fd', '#7dd3fc', '#38bdf8', '#0284c7'],
              }}
              fontSize={12}
              blockSize={12}
              blockMargin={4}
              labels={{ totalCount: '{{count}} contributions in the last year' }}
            />
          </div>
        </div>

        {/* GitHub Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h3 className="font-bold text-slate-900 mb-4">📊 GitHub Stats</h3>
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${profile.github}&show_icons=true&theme=default&title_color=0284c7&text_color=475569&icon_color=7c3aed&border_color=e2e8f0`}
              alt="GitHub Stats"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </div>
          <div className="card">
            <h3 className="font-bold text-slate-900 mb-4">🔥 Streak Stats</h3>
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${profile.github}&theme=default&background=ffffff&ring=0284c7&fire=7c3aed&currStreakLabel=0284c7&border=e2e8f0`}
              alt="GitHub Streak"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </div>
        </div>

        {/* Top Languages */}
        <div className="card mb-8">
          <h3 className="font-bold text-slate-900 mb-4">💻 Top Languages</h3>
          <img
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.github}&layout=compact&theme=default&title_color=0284c7&text_color=475569&border_color=e2e8f0`}
            alt="Top Languages"
            className="rounded-lg"
            loading="lazy"
          />
        </div>

        {/* Content platforms */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              platform: 'LinkedIn',
              handle: 'Puneeth B S',
              url: profile.linkedin,
              icon: '💼',
              desc: 'Professional network — QA leadership, career insights, and industry connections',
              stat: 'Connect on LinkedIn',
              color: '#0077b5',
            },
            {
              platform: 'GitHub',
              handle: `@${profile.github}`,
              url: profile.githubUrl,
              icon: '🐙',
              desc: 'Open-source projects: Playwright frameworks, Selenium repos, AI testing tools',
              stat: `github.com/${profile.github}`,
              color: '#24292e',
            },
          ].map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card hover:border-sky-300 block"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="font-bold text-slate-900 mb-1">{item.platform}</div>
              <div className="text-sm mb-2 font-medium" style={{ color: item.color }}>{item.handle}</div>
              <p className="text-slate-500 text-sm mb-3">{item.desc}</p>
              <span className="text-xs bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-slate-600">
                {item.stat}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
