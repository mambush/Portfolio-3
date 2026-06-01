import { motion } from 'framer-motion';
import { FormEvent, useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="mt-24 scroll-mt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="glass-card"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Let&apos;s build something together</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Email, GitHub, LinkedIn, or local connection — I&apos;m available for junior roles, internships, and
              collaborative projects.
            </p>
            <div className="mt-8 space-y-4 rounded-3xl bg-slate-100/80 p-6 ring-1 ring-slate-300/10 dark:bg-slate-950/80 dark:ring-white/10">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Email</p>
                <p className="mt-2 text-slate-700 dark:text-slate-200">siphelosp2nyands@gmail.com</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Location</p>
                <p className="mt-2 text-slate-700 dark:text-slate-200">Cape Town, South Africa</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Profile</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a href="https://github.com/mambush" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100/90 px-4 py-2 text-sm text-slate-950 transition hover:bg-slate-200 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800">
                    GitHub
                  </a>
                  <a href="https://linkedin.com/in/siphelo-nyandana-a2077b262" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100/90 px-4 py-2 text-sm text-slate-950 transition hover:bg-slate-200 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] border border-slate-300/10 bg-slate-100/80 p-8 shadow-xl shadow-slate-950/10 dark:border-white/10 dark:bg-slate-950/80">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                Full name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-3 w-full rounded-3xl border border-slate-300/10 bg-slate-100/90 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10 dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-100"
                placeholder="Siphelo Nyandana"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-3 w-full rounded-3xl border border-slate-300/10 bg-slate-100/90 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10 dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-100"
                placeholder="hello@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-3 w-full rounded-3xl border border-slate-300/10 bg-slate-100/90 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10 dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-100"
                placeholder="Tell me about the role or project you have in mind..."
              />
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
              Send message
            </button>
            {submitted ? <p className="text-sm text-emerald-300">Thanks! I&apos;ll get back to you soon.</p> : null}
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
