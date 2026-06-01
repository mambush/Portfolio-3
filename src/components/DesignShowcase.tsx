import { motion } from 'framer-motion';
import { designPortfolio } from '../data/portfolio';

const DesignShowcase = () => {
  return (
    <section id="design" className="mt-24 scroll-mt-24">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Graphic Design</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Creative systems</h2>
        </div>
        <p className="max-w-xl text-slate-300">
          Background in visual communication that supports polished app interfaces, brand identities, and campaign graphics.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {designPortfolio.map((item, index) => (
          <motion.article
            key={item.title}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25, delay: index * 0.05 }}
            className="glass-card flex flex-col gap-5"
          >
            <div className="rounded-[2rem] bg-gradient-to-br from-fuchsia-600/20 via-sky-500/10 to-slate-950/30 p-6">
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{item.category}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{item.title}</p>
            </div>
            <p className="text-slate-600 dark:text-slate-300">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default DesignShowcase;
