import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { projects } from '../data/portfolio';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = useMemo(
    () => ['All', ...new Set(projects.flatMap((project) => project.tags))],
    [],
  );

  const visibleProjects = useMemo(
    () => (activeFilter === 'All' ? projects : projects.filter((project) => project.tags.includes(activeFilter))),
    [activeFilter],
  );

  return (
    <section id="projects" className="mt-24 scroll-mt-24">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Projects</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Recent work</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {filters.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveFilter(tag)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeFilter === tag
                  ? 'bg-sky-500 text-slate-950'
                  : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: index * 0.1 }}
            className="glass-card overflow-hidden"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-600/20 via-fuchsia-600/10 to-slate-950/30 p-6">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_30%)]"></div>
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-300">{project.role}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
                </div>
                <div className="h-20 w-20 overflow-hidden rounded-3xl bg-white/10 text-center text-slate-900 dark:text-slate-200">
                  {project.imageSrc ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <span className="block text-lg font-semibold">Img</span>
                      <span className="text-xs uppercase tracking-[0.24em] text-slate-400">Placeholder</span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100/80 px-3 py-1 text-xs text-slate-700 ring-1 ring-slate-300/10 dark:bg-slate-900/80 dark:text-slate-300 dark:ring-white/10">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300/10 bg-slate-100/90 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:border-sky-500/40 dark:border-white/10 dark:bg-slate-950/90 dark:text-slate-100"
                >
                  GitHub
                </a>
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
