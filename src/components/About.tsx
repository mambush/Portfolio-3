import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="mt-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="glass-card"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">About Me</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Professional profile</p>
          </div>
          <div className="rounded-3xl bg-slate-100/70 px-5 py-4 text-slate-600 ring-1 ring-slate-300/10 dark:bg-slate-950/70 dark:text-slate-300 dark:ring-white/10 md:max-w-sm">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Location</p>
            <p className="mt-2 text-base">Cape Town, South Africa</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-slate-600 dark:text-slate-300">
            <p>
              I am a Junior Software Developer experienced in Angular, React, JavaScript, and C#. I build scalable,
              user-focused applications with modern frontend and backend practices.
            </p>
            <p>
              My work blends clean UI, responsive design, and strong problem-solving within Agile teams. I enjoy
              collaborating with designers, QA, and backend developers to create polished digital experiences.
            </p>
          </div>
          <div className="grid gap-4 rounded-3xl bg-slate-100/70 p-6 ring-1 ring-slate-300/10 dark:bg-slate-950/70 dark:ring-white/10">
            <div className="rounded-3xl bg-slate-100/80 p-5 text-slate-950 shadow-xl shadow-slate-500/10 dark:bg-slate-900/80 dark:text-slate-100 dark:shadow-slate-950/20">
              <h3 className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Specialisations</h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Modern web technologies, responsive interfaces, backend integration, secure authentication, and
                strong UI foundations informed by graphic design experience.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {['Angular', 'React', 'C#', 'Graphic Design'].map((skill) => (
                <div key={skill} className="rounded-3xl bg-slate-100/80 p-4 text-sm text-slate-700 ring-1 ring-slate-300/10 dark:bg-slate-950/80 dark:text-slate-200 dark:ring-white/10">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
