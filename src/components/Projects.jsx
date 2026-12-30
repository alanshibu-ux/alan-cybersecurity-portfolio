import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Radar,
  Terminal,
  X,
} from 'lucide-react';
import SectionLabel from './SectionLabel';
import { profile, projects } from '../data/portfolio';

const ICONS = {
  Code2,
  Terminal,
  Radar,
};

const ACCENT_STYLES = {
  blue: 'from-[#59c7ff]/15 via-transparent to-transparent text-[#59c7ff]',
  green: 'from-[#b8ff5c]/15 via-transparent to-transparent text-[#b8ff5c]',
  cyan: 'from-[#42e8e0]/15 via-transparent to-transparent text-[#59c7ff]',
};

export default function Projects() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="projects" className="section-wrap section-pad">
      <SectionLabel number="03">SELECTED WORK</SectionLabel>

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[clamp(32px,4.4vw,48px)] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">
            Projects &amp; <span className="gradient-text">practice.</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] text-[#98a6b7]">
            Learning translated into practical builds and authorized security
            exploration. Click any card for field notes.
          </p>
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b8ff5c] transition-opacity hover:opacity-80"
        >
          GitHub profile <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const Icon = ICONS[project.icon] || Code2;
          const accent = ACCENT_STYLES[project.accent] || ACCENT_STYLES.green;
          return (
            <motion.article
              key={project.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${project.title}`}
              className="glass group flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left outline-none transition-colors hover:border-[#59c7ff]/40 focus-visible:ring-2 focus-visible:ring-[#b8ff5c]"
            >
              {/* Top label */}
              <div className="mono flex items-center justify-between px-5 py-4 text-[10px] tracking-[0.16em] text-[#8394a8]">
                <span>{project.n} // PROJECT</span>
                <Icon size={19} className="text-[#b8ff5c]" />
              </div>

              {/* Blueprint visual header */}
              <div
                className={`relative flex h-44 items-center justify-center overflow-hidden border-y border-white/10 bg-[#091018] bg-gradient-to-br ${accent}`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(89,199,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(89,199,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '26px 26px',
                  }}
                />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#b8ff5c]/30 bg-[#0b131d]/80 shadow-[0_0_50px_rgba(89,199,255,0.12)] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={44} strokeWidth={1.25} className="text-[#b8ff5c]" />
                </div>
                <span className="mono absolute bottom-3 right-3.5 text-[10px] tracking-[0.14em] text-[#74879b]">
                  FIELD NOTES — {project.n}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <span className="mono text-[10px] uppercase tracking-[0.15em] text-[#b8ff5c]">
                  {project.category}
                </span>
                <h3 className="mt-2.5 text-lg font-bold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#98a6b7]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#c0cedd]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-[#dce6f1]">
                    <span className="transition-colors group-hover:text-[#b8ff5c]">
                      Read field notes
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#b8ff5c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-xl rounded-2xl border border-white/15 bg-[#0c131d] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#9db0c3] transition-colors hover:border-white/25 hover:text-white"
              >
                <X size={18} />
              </button>

              <span className="mono text-[11px] uppercase tracking-[0.16em] text-[#b8ff5c]">
                {selected.n} // {selected.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-2.5 pr-10 text-2xl font-extrabold tracking-tight text-white"
              >
                {selected.title}
              </h3>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#a8b6c7]">
                {selected.details}
              </p>

              <div className="mt-6">
                <h4 className="mono mb-3 text-[11px] uppercase tracking-[0.16em] text-[#59c7ff]">
                  Key Focus Areas
                </h4>
                <ul className="space-y-2.5">
                  {selected.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#d4e0ec]"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#b8ff5c]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#cddae7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  View on GitHub <ExternalLink size={15} />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="btn btn-ghost"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
