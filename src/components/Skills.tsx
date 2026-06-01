import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';

const Skills = () => {
  return (
    <section id="skills" className="mt-24 scroll-mt-24">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Skills</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">What I bring to every project</h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            I work across frontend, backend, tooling, and development practices to deliver reliable, easy-to-maintain
            solutions.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
            className="glass-card"
          >
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{category.title}</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {category.items.map((skill) => (
                <div key={skill} className="rounded-3xl bg-slate-100/80 px-4 py-3 text-sm text-slate-700 ring-1 ring-slate-300/10 dark:bg-slate-950/80 dark:text-slate-200 dark:ring-white/10">
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
