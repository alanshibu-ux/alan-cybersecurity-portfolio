import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SectionLabel from './SectionLabel';
import InteractiveTerminal from './InteractiveTerminal';
import { stats } from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  return (
    <section id="about" className="section-wrap section-pad">
      <SectionLabel number="01">ABOUT ME</SectionLabel>

      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-[clamp(32px,4.4vw,50px)] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">
            Curiosity is my
            <br />
            <span className="gradient-text">first line of defense.</span>
          </h2>

          <div className="mt-7 space-y-4 text-[15px] leading-[1.85] text-[#98a6b7]">
            <p>
              I&apos;m a Bachelor of Computer Applications (BCA) student focused on
              cybersecurity. I enjoy understanding how systems work, how
              vulnerabilities emerge, and how thoughtful security practices can
              protect digital environments.
            </p>
            <p>
              From ethical hacking and network security to penetration testing,
              I&apos;m building a practical foundation through study,
              experimentation, and hands-on labs. I&apos;m eager to grow,
              collaborate, and take on real-world security challenges.
            </p>
          </div>

          <div className="mt-7 flex items-center gap-3 rounded-r-xl border-l-2 border-[#b8ff5c] bg-[#b8ff5c]/[0.05] px-4 py-3.5 text-sm font-medium text-[#d5e2ee]">
            <Sparkles size={17} className="shrink-0 text-[#b8ff5c]" />
            <span>Learn continuously. Think critically. Secure responsibly.</span>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.1 }}
        >
          <InteractiveTerminal />
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="flex flex-col gap-2"
          >
            <strong className="text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-[42px]">
              {stat.value}
              {stat.suffix && <span className="text-[#b8ff5c]">{stat.suffix}</span>}
            </strong>
            <span className="mono text-[10px] tracking-[0.16em] text-[#8495a9]">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
