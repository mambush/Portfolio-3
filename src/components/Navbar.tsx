import { motion } from 'framer-motion';
import { navigation } from '../data/portfolio';

type NavbarProps = {
  activeSection: string;
  theme: 'light' | 'dark';
  setTheme: (value: 'light' | 'dark') => void;
};

const navItems = navigation;

const Navbar = ({ activeSection, theme, setTheme }: NavbarProps) => {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="sticky top-0 z-40 border-b border-slate-200/10 bg-slate-50/95 backdrop-blur-xl text-slate-950 dark:border-white/10 dark:bg-slate-950/95 dark:text-slate-100"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-8">
        <a href="#home" className="text-lg font-semibold tracking-wide text-slate-950 dark:text-slate-100">
          Siphelo Nyandana
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-3 py-2 text-sm font-medium transition duration-200 ${
                activeSection === item.id
                  ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                  : 'text-slate-700 hover:bg-slate-100/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-slate-100'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/20 bg-slate-200/70 text-slate-800 transition hover:border-sky-400/40 hover:text-slate-950 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:text-sky-300"
          >
            {theme === 'dark' ? '☀' : '🌙'}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
