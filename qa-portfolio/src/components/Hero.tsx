import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-violet-50">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.04)_1px,transparent_1px)] bg-[size:50px_50px]" />
      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-sm rounded-full px-4 py-2 mb-8 text-sm text-slate-500">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse inline-block" />
            {profile.subtitle}
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-4 leading-tight">
            {profile.name}
          </h1>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
            {profile.title}
          </h2>

          {/* Tagline */}
          <p className="text-lg text-slate-500 max-w-2xl mb-10">
            {profile.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              View GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
              LinkedIn Profile
            </a>
            <a href={profile.website} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Blog & Tutorials
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 md:gap-16">
            {[
              { value: '8+', label: 'Years in QA' },
              { value: '3+', label: 'Live AI Tools' },
              { value: '5+', label: 'AI Agents Built' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-slate-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-300 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
