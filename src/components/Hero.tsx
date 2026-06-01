import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const phrases = ['Frontend & Full-Stack', 'Modern UI Builder', 'Problem Solver', 'Technical Communicator'];

const Hero = () => {
  const [displayText, setDisplayText] = useState('Frontend & Full-Stack');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setDisplayText(phrases[index]);
  }, [index]);

  const typedText = useMemo(() => `${displayText}`.split(''), [displayText]);

  return (
    <section id="home" className="relative overflow-hidden rounded-[2rem] border border-slate-200/10 bg-slate-100/80 px-6 py-20 shadow-glow backdrop-blur-xl md:px-12 md:py-24 dark:border-white/10 dark:bg-slate-900/80">
      <div className="absolute inset-0 bg-hero-gradient opacity-80 blur-3xl"></div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 text-slate-950 dark:text-slate-100">
        <div className="space-y-6 md:max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">
            Junior Software Developer
          </p>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl md:text-6xl">
              Hi, I&apos;m Siphelo Nyandana.
            </h1>
            <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
              I build polished, scalable web applications with a strong focus on responsive design, clean code, and user-first experiences.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-100/80 p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-300/10 dark:bg-slate-950/80 dark:shadow-slate-950/40 dark:ring-white/10">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">Specialty</p>
            <p className="mt-3 text-2xl font-semibold text-slate-950 dark:text-slate-100">
              <span className="text-sky-600 dark:text-sky-300">{typedText}</span>
              <span className="inline-block h-7 w-1 animate-pulse bg-slate-950 dark:bg-slate-100 align-middle"></span>
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="glass-card"
          >
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Selected Highlights</h2>
            <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
              <li>• Built web apps using Angular, React, and C# with cross-functional teams.</li>
              <li>• Integrated secure REST APIs, JWT/OAuth authentication and responsive workflows.</li>
              <li>• Combined software development with graphic design for polished visual systems.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-300/10 bg-slate-100/90 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:border-sky-400/50 hover:text-sky-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:text-sky-300"
              >
                Contact Me
              </a>
              <a
                href="/Siphelo-Nyandana-CV.pdf"
                download="Siphelo-Nyandana-CV.pdf"
                className="inline-flex items-center justify-center rounded-full bg-slate-100/60 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          <div className="glass-card flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Connect with me</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Reach out for internships, junior developer roles, or collaborative projects.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <a
                href="https://github.com/mambush"
                target="_blank"
                rel="noreferrer"
                className="rounded-3xl border border-slate-300/20 bg-slate-100/70 px-4 py-5 text-center transition hover:border-sky-500/30 dark:border-white/10 dark:bg-slate-950/70"
              >
                <p className="text-lg font-semibold text-slate-950 dark:text-white">GitHub</p>
              </a>
              <a
                href="https://linkedin.com/in/siphelo-nyandana-a2077b262"
                target="_blank"
                rel="noreferrer"
                className="rounded-3xl border border-slate-300/20 bg-slate-100/70 px-4 py-5 text-center transition hover:border-fuchsia-500/30 dark:border-white/10 dark:bg-slate-950/70"
              >
                <p className="text-lg font-semibold text-slate-950 dark:text-white">LinkedIn</p>
              </a>
              <a
                href="mailto:siphelosp2nyands@gmail.com"
                className="rounded-3xl border border-slate-300/20 bg-slate-100/70 px-4 py-5 text-center transition hover:border-emerald-500/30 dark:border-white/10 dark:bg-slate-950/70"
              >
                <p className="text-lg font-semibold text-slate-950 dark:text-white">Email</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
