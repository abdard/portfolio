import { ArrowUpRight, Mail, Github, Terminal } from "lucide-react";
import { PROFILE, PROJECTS, SKILLS } from "@/data/projects";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-[#fafafa]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <a href="#" className="inline-flex items-center gap-2 font-bold tracking-tight text-slate-900">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
              A
            </span>
            <span>{PROFILE.handle}</span>
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Primary">
            <a href="#projects" className="hover:text-slate-900">
              Projects
            </a>
            <a href="#stack" className="hover:text-slate-900">
              Stack
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* Intro */}
        <section className="border-b border-slate-200 py-16 sm:py-20">
          <p className="text-sm font-medium text-blue-700">{PROFILE.role}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {PROFILE.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {PROFILE.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              GitHub ({PROFILE.handle})
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
          </div>
        </section>

        {/* Selected Projects */}
        <section id="projects" className="border-b border-slate-200 py-14">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Selected Projects
            </h2>
            <span className="text-sm text-slate-500">{PROJECTS.length} repositories</span>
          </div>

          <div className="mt-8 space-y-8">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-500">{project.category}</p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        Source Code
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {project.demoNote && (
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-3 py-1.5 text-xs text-slate-600 border border-slate-200">
                    <Terminal className="h-3.5 w-3.5 text-blue-700" />
                    {project.demoNote}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section id="stack" className="border-b border-slate-200 py-14">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Technical Stack
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {SKILLS.map((col) => (
              <div key={col.group}>
                <h3 className="text-sm font-semibold text-slate-900">{col.group}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-14">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Contact</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            Open to software engineering opportunities (fullstack or backend). Reach out by
            email or browse my repositories on GitHub.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-semibold">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-blue-700 hover:underline"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-800 hover:underline"
            >
              github.com/{PROFILE.handle}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 text-xs text-slate-500">
          <span>
            {PROFILE.name} ({PROFILE.handle})
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}
