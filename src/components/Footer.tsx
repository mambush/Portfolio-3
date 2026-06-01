const Footer = () => {
  return (
    <footer className="border-t border-slate-200/10 bg-slate-50/95 px-6 py-8 text-slate-600 backdrop-blur-xl md:px-8 dark:border-white/10 dark:bg-slate-950/95 dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Siphelo Nyandana. Built for junior dev roles and early career growth.</p>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
          <a href="https://github.com/mambush" target="_blank" rel="noreferrer" className="transition hover:text-sky-300">
            GitHub
          </a>
          <a href="https://linkedin.com/in/siphelo-nyandana-a2077b262" target="_blank" rel="noreferrer" className="transition hover:text-fuchsia-300">
            LinkedIn
          </a>
          <a href="mailto:siphelosp2nyands@gmail.com" className="transition hover:text-emerald-300">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
