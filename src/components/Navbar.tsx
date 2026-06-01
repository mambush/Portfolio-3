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
      className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-8">
        <a href="#home" className="text-lg font-semibold tracking-wide text-slate-100">
          Siphelo Nyandana
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-3 py-2 text-sm font-medium transition duration-200 ${
                activeSection === item.id
                  ? 'bg-sky-500/15 text-sky-300'
                  : 'text-slate-300 hover:bg-white/5 hover:text-slate-100'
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
          >
            {theme === 'dark' ? '☀' : '🌙'}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
