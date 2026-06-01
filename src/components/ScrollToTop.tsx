import { useEffect, useState } from 'react';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-slate-300/10 bg-slate-100/90 text-2xl text-slate-950 shadow-xl shadow-slate-200/40 transition duration-300 hover:border-sky-400/50 hover:bg-slate-200 dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-slate-950/40 dark:hover:bg-slate-800 ${
        visible ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
};

export default ScrollToTop;
