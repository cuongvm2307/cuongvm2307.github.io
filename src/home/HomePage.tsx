import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  Check,
  Copy,
  Cpu,
  Facebook,
  Github,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  Workflow,
  X
} from 'lucide-react';
import type { Language } from '../i18n';
import NeuralCanvas from './NeuralCanvas';
import AgentTerminal from './AgentTerminal';
import {
  AI_SKILLS,
  copy,
  JOBS,
  PILLARS,
  PROFILE,
  PROJECTS,
  TECH_TAGS,
  UNITY_SKILLS,
  yearsOfExperience
} from './content';

interface Props {
  language: Language;
  onLanguageChange: (l: Language) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }
};

function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <motion.div {...fadeUp} className="mb-14 max-w-3xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-sky-300/80">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{intro}</p>}
    </motion.div>
  );
}

function SkillBar({ name, value, tone, delay }: { key?: string; name: string; value: number; tone: 'unity' | 'ai'; delay: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between font-mono text-xs">
        <span className="text-slate-300">{name}</span>
        <span className="text-slate-500">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
          className={`h-full rounded-full ${
            tone === 'unity' ? 'bg-gradient-to-r from-slate-200 to-sky-300' : 'bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400'
          }`}
        />
      </div>
    </div>
  );
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div onMouseMove={spotlight} className={`spotlight glass relative overflow-hidden rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

export default function HomePage({ language, onLanguageChange }: Props) {
  const t = copy[language];
  const years = yearsOfExperience();
  const fill = (s: string) => s.replace('{years}', String(years));
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 120);
    return () => window.clearTimeout(id);
  }, []);

  const nav = [
    ['ai', t.nav.ai],
    ['stack', t.nav.stack],
    ['work', t.nav.work],
    ['projects', t.nav.projects],
    ['contact', t.nav.contact]
  ] as const;

  const stats: Array<[string, string]> = [
    [`${years}+`, t.hero.stats[0]],
    ['5', t.hero.stats[1]],
    ['60', t.hero.stats[2]],
    ['AI-first', t.hero.stats[3]]
  ];

  const pillarIcons = [Bot, Sparkles, Workflow];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const LangToggle = (
    <div className="flex rounded-full border border-white/10 bg-white/5 p-0.5 font-mono text-[11px]">
      {(['vi', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => onLanguageChange(l)}
          className={`cursor-pointer rounded-full px-2.5 py-1 uppercase transition ${
            language === l ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05060b] font-sans text-slate-200 selection:bg-violet-500/40 selection:text-white">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-white/5 bg-[#05060b]/75 backdrop-blur-xl' : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-white via-sky-300 to-violet-500 font-display text-sm font-bold text-slate-950 transition group-hover:rotate-12">
              CV
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              {PROFILE.shortName}
              <span className="text-slate-500">.dev</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-sm text-slate-400 transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            {LangToggle}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-200"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          </div>
          <button className="cursor-pointer text-white md:hidden" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/5 bg-[#05060b]/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block py-3 text-slate-300">
                {label}
              </a>
            ))}
            <div className="mt-3">{LangToggle}</div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
        <NeuralCanvas />
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[620px] rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05060b] to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-1.5 text-xs text-emerald-200 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t.hero.status}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-slate-400 sm:text-sm"
          >
            {PROFILE.name} · {t.hero.kicker}
          </motion.p>

          <h1 className="max-w-5xl font-display text-[2.5rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {t.hero.lineA} <span className="text-shimmer-unity">{t.hero.lineB}</span>
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {t.hero.lineC} <span className="text-gradient-ai">{t.hero.lineD}</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {fill(t.hero.sub)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#ai"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:shadow-violet-700/50"
            >
              <Sparkles className="h-4 w-4" />
              {t.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40"
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4"
          >
            {stats.map(([v, label]) => (
              <div key={label} className="bg-[#05060b]/80 px-5 py-5 backdrop-blur">
                <dt className="font-display text-2xl font-bold text-white sm:text-3xl">{v}</dt>
                <dd className="mt-1 text-xs text-slate-500">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative border-y border-white/5 bg-white/[0.015] py-5">
        <div className="marquee-mask overflow-hidden">
          <div className="marquee flex w-max gap-10">
            {[...TECH_TAGS, ...TECH_TAGS].map((tag, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-slate-500">
                {tag}
                <span className="text-violet-500/60">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <main className="relative">
        {/* AI × UNITY */}
        <section id="ai" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
          <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.05fr]">
            <SectionHead eyebrow={t.ai.eyebrow} title={t.ai.title} intro={t.ai.intro} />
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }}>
              <AgentTerminal />
            </motion.div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <motion.div key={p.tag} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
                  <Card className="h-full p-7">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-sky-400/20 to-violet-500/20 ring-1 ring-white/10">
                        <Icon className="h-5 w-5 text-sky-200" />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">{p.tag}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">{p.title[language]}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.body[language]}</p>
                    <ul className="mt-6 space-y-2.5">
                      {p.points[language].map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-sm text-slate-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp} className="mt-16">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">{t.ai.loopTitle}</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {t.ai.loop.map(([step, desc], i) => (
                <div key={step} className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6">
                  <span className="font-mono text-xs text-violet-300">0{i + 1}</span>
                  <h4 className="mt-2 font-display text-lg font-semibold text-white">{step}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                  {i < 3 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-[#05060b] p-1 text-slate-500 ring-1 ring-white/10 lg:block" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* STACK */}
        <section id="stack" className="relative scroll-mt-20 border-t border-white/5 py-28 sm:py-36">
          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHead eyebrow={t.stack.eyebrow} title={t.stack.title} />
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { label: t.stack.unity, icon: Boxes, skills: UNITY_SKILLS, tone: 'unity' as const },
                { label: t.stack.aiLabel, icon: Cpu, skills: AI_SKILLS, tone: 'ai' as const }
              ].map((col) => (
                <motion.div key={col.label} {...fadeUp}>
                  <Card className="h-full p-8">
                    <div className="mb-8 flex items-center gap-3">
                      <col.icon className={`h-5 w-5 ${col.tone === 'unity' ? 'text-white' : 'text-violet-300'}`} />
                      <h3 className="font-display text-lg font-semibold text-white">{col.label}</h3>
                    </div>
                    <div className="space-y-6">
                      {col.skills.map(([n, v], i) => (
                        <SkillBar key={n} name={n} value={v} tone={col.tone} delay={i * 0.08} />
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="scroll-mt-20 border-t border-white/5 py-28 sm:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHead eyebrow={t.work.eyebrow} title={fill(t.work.title)} />
            <ol className="relative ml-2 border-l border-white/10">
              {JOBS.map((job, i) => (
                <motion.li key={job.company} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
                  <span
                    className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-[#05060b] ${
                      job.current ? 'bg-gradient-to-br from-sky-300 to-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.8)]' : 'bg-slate-600'
                    }`}
                  />
                  <div className="grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-8">
                    <div className="font-mono text-sm text-slate-500">
                      {job.period}
                      {job.current && (
                        <span className="ml-2 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] uppercase text-emerald-300">{t.work.now}</span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                        {job.role} <span className="text-slate-500">@ {job.company}</span>
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">{job.body[language]}</p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
            <motion.p {...fadeUp} className="mt-12 font-mono text-xs text-slate-500">
              🎓 {t.work.edu}
            </motion.p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-20 border-t border-white/5 py-28 sm:py-36">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHead eyebrow={t.projects.eyebrow} title={t.projects.title} intro={t.projects.intro} />
            <div className="grid gap-5 md:grid-cols-2">
              {PROJECTS.map((p, i) => (
                <motion.div key={p.code} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.1 }}>
                  <Card className="group h-full p-8">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs text-slate-500">{p.code}</span>
                      <ArrowUpRight className="h-5 w-5 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-white">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.body[language]}</p>
                    <p className="mt-6 inline-flex items-center gap-2 rounded-lg border border-emerald-400/15 bg-emerald-400/5 px-3 py-1.5 text-xs text-emerald-200">
                      <Sparkles className="h-3.5 w-3.5" /> {p.metric[language]}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                          {s}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-20 px-5 pb-24 pt-10 sm:px-8">
          <motion.div
            {...fadeUp}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 px-6 py-20 text-center sm:px-16 sm:py-28"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.35),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(56,189,248,0.25),transparent_55%)]" />
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-sky-200/80">{t.contact.eyebrow}</p>
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">{t.contact.title}</h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300">{t.contact.body}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-100"
                >
                  <Mail className="h-4 w-4" /> {t.contact.cta}
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-mono text-sm text-white backdrop-blur transition hover:border-white/50"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                  {copied ? t.contact.copied : PROFILE.email}
                </button>
              </div>
              <div className="mt-10 flex justify-center gap-3">
                {[
                  [Github, PROFILE.github, 'GitHub'],
                  [Linkedin, PROFILE.linkedin, 'LinkedIn'],
                  [Facebook, PROFILE.facebook, 'Facebook']
                ].map(([Icon, href, label]) => {
                  const I = Icon as typeof Github;
                  return (
                    <a
                      key={label as string}
                      href={href as string}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label as string}
                      className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-1 hover:border-white/40 hover:text-white"
                    >
                      <I className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.shortName} · {t.footer}
          </p>
          <div className="flex gap-5">
            <a href="/policy" className="transition hover:text-white">
              {t.nav.policy}
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="transition hover:text-white">
              GitHub
            </a>
            <a href="#top" className="transition hover:text-white">
              ↑ Top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
