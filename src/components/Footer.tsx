const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 px-6 py-8 text-slate-400 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Siphelo Nyandana. Built for junior dev roles and early career growth.</p>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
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
