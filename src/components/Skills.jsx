import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Code2,
  Database,
  Globe,
  LockKeyhole,
  Network,
  Radar,
  SearchCheck,
  Shield,
  Terminal,
} from 'lucide-react';
import SectionLabel from './SectionLabel';
import { skillCategories, skills } from '../data/portfolio';

const ICONS = {
  Terminal,
  Network,
  Code2,
  Globe,
  Database,
  Radar,
  Shield,
  Activity,
  SearchCheck,
  LockKeyhole,
};

export default function Skills() {
  const [category, setCategory] = useState('All');

  const filtered =
    category === 'All'
      ? skills
      : skills.filter((item) => item.category === category);

  return (
    <section id="skills" className="section-wrap section-pad">
      <SectionLabel number="02">SKILLS &amp; TOOLKIT</SectionLabel>

      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[clamp(32px,4.4vw,48px)] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">
            My technical <span className="gradient-text">arsenal.</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] text-[#98a6b7]">
            Tools and foundations I&apos;m developing through coursework, labs,
            and hands-on practice.
          </p>
        </div>

        {/* Category filter tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {skillCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`mono rounded-lg border px-3.5 py-2 text-[11px] tracking-[0.06em] transition-all ${
                  active
                    ? 'border-[#b8ff5c]/60 bg-[#b8ff5c]/15 text-[#b8ff5c]'
                    : 'border-white/10 bg-white/[0.03] text-[#9ab0c4] hover:border-white/25 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill) => {
            const Icon = ICONS[skill.icon] || Terminal;
            return (
              <motion.article
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                whileHover={{ y: -5 }}
                className="glass group flex flex-col justify-between rounded-xl p-5 transition-colors hover:border-[#b8ff5c]/40"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#b8ff5c]/20 bg-[#b8ff5c]/[0.08] text-[#b8ff5c] transition-transform group-hover:scale-105">
                      <Icon size={19} />
                    </span>
                    <span className="mono text-[10px] uppercase tracking-[0.12em] text-[#77889c]">
                      {skill.category.split(' ')[0]}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold text-white">
                    {skill.name}
                  </h3>
                  <p className="mono mt-1 text-[11px] text-[#59c7ff]">
                    {skill.type}
                  </p>
                </div>
                <p className="mt-3.5 text-[12.5px] leading-relaxed text-[#92a2b4]">
                  {skill.summary}
                </p>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
