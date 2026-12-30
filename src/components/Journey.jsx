import React from 'react';
import { motion } from 'framer-motion';
import { Award, LockKeyhole, Shield, Sparkles } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { milestones, timeline } from '../data/portfolio';

const MILESTONE_ICONS = [Award, LockKeyhole, Sparkles];

export default function Journey() {
  return (
    <section id="journey" className="section-wrap section-pad">
      <SectionLabel number="04">LEARNING JOURNEY</SectionLabel>

      <h2 className="mb-12 text-[clamp(32px,4.4vw,48px)] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">
        Grounded in learning.
        <br />
        <span className="gradient-text">Driven by practice.</span>
      </h2>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
        {/* Timeline */}
        <div className="relative pl-4">
          {timeline.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className={`relative border-l pb-10 pl-8 last:border-l-transparent last:pb-0 ${
                idx === timeline.length - 1
                  ? 'border-transparent'
                  : 'border-[#59c7ff]/25'
              }`}
            >
              <span
                className={`absolute -left-[5.5px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                  item.active
                    ? 'border-[#b8ff5c] bg-[#b8ff5c] shadow-[0_0_14px_rgba(184,255,92,0.65)]'
                    : 'border-[#6b8096] bg-[#192431]'
                }`}
              />

              <span className="mono text-[11px] uppercase tracking-[0.15em] text-[#b8ff5c]">
                {item.date}
              </span>
              <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-sm font-medium text-[#c5d3e1]">
                {item.org}
              </p>
              <p className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-[#95a4b6]">
                {item.description}
              </p>
              <span
                className={`mt-3.5 inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  item.tone === 'blue'
                    ? 'bg-[#59c7ff]/10 text-[#59c7ff]'
                    : 'bg-[#b8ff5c]/10 text-[#b8ff5c]'
                }`}
              >
                {item.chip}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Credentials & Milestones Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass rounded-2xl p-7"
        >
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#b8ff5c]/25 bg-[#b8ff5c]/[0.08] text-[#b8ff5c]">
            <Shield size={24} />
          </div>
          <span className="mono text-[10px] uppercase tracking-[0.16em] text-[#b8ff5c]">
            CERTIFICATIONS &amp; MILESTONES
          </span>
          <h3 className="mt-2 text-2xl font-extrabold text-white">
            Knowledge in progress.
          </h3>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#98a6b7]">
            This space is reserved for verified certifications, workshops, CTF
            write-ups, and achievements as they are earned.
          </p>

          <div className="mt-6 space-y-3">
            {milestones.map((m, idx) => {
              const Icon = MILESTONE_ICONS[idx % MILESTONE_ICONS.length];
              return (
                <div
                  key={m.title}
                  className="rounded-xl border border-dashed border-white/15 bg-black/20 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-[#e2ebf4]">
                      <Icon size={16} className="text-[#59c7ff]" />
                      <span>{m.title}</span>
                    </div>
                    <span className="mono rounded border border-white/10 px-2 py-0.5 text-[10px] text-[#8da0b4]">
                      {m.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-6 text-xs leading-relaxed text-[#8495a8]">
                    {m.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
