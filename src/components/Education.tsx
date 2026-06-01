import { motion } from 'framer-motion';
import { education } from '../data/portfolio';

const Education = () => {
  return (
    <section id="education" className="mt-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="glass-card"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Education</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Academic background</h2>
          </div>
          <p className="max-w-lg text-slate-300">
            Continuous learning across technical and design disciplines to support strong development and visual thinking.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-slate-300/10 bg-slate-100/80 p-6 shadow-xl shadow-slate-200/10 dark:border-white/10 dark:bg-slate-950/80">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{item.date}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{item.school}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
