import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="mt-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="glass-card"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Experience</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Professional timeline</h2>
          </div>
          <div className="rounded-3xl bg-slate-100/70 px-5 py-4 text-slate-600 ring-1 ring-slate-300/10 dark:bg-slate-950/70 dark:text-slate-300 dark:ring-white/10 md:max-w-xs">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-600 dark:text-sky-300">Company</p>
            <p className="mt-2 text-base text-slate-950 dark:text-slate-100">CAPACITI</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8">
          <article className="rounded-3xl border border-slate-300/10 bg-slate-100/80 p-8 shadow-xl shadow-slate-200/15 dark:border-white/10 dark:bg-slate-950/80">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Frontend Developer Intern → Junior Developer</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">Jan 2024 – Jul 2025</h3>
              </div>
              <span className="rounded-full bg-slate-100/80 px-4 py-2 text-sm text-slate-700 ring-1 ring-slate-300/10 dark:bg-slate-900/80 dark:text-slate-300 dark:ring-white/10">
                Angular · React · C#
              </span>
            </div>
            <div className="mt-6 grid gap-3 text-slate-600 dark:text-slate-300 sm:grid-cols-2">
              {[
                'Developed web applications using Angular, React, and C#.',
                'Worked in Agile Scrum teams with sprint planning and reviews.',
                'Integrated REST APIs, JWT, and OAuth authentication.',
                'Participated in code reviews and built maintainable solutions.',
              ].map((item) => (
                <p key={item} className="leading-7">
                  {item}
                </p>
              ))}
            </div>
          </article>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
