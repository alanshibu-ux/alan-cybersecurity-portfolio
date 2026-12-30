import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  LockKeyhole,
  MapPin,
  Radar,
  Shield,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const showImage = Boolean(profile.profileImage && !imgError);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-78px)] items-center overflow-hidden py-16 lg:py-24"
    >
      <div className="hero-grid-bg pointer-events-none absolute inset-0 -z-10" />

      <div className="section-wrap grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mono mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] tracking-[0.14em] text-[#c2cfdc]">
            <span className="status-dot status-pulse" />
            <span>{profile.status}</span>
          </div>

          <p className="mb-3 text-lg font-medium text-[#b8c4d1] sm:text-xl">
            Hi, I&apos;m <span className="font-bold text-[#b8ff5c]">{profile.name}</span>
          </p>

          <h1 className="text-[clamp(42px,5.6vw,70px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-white">
            Aspiring{' '}
            <span className="gradient-text">Cybersecurity</span>
            <br />
            Professional<span className="text-[#b8ff5c]">.</span>
          </h1>

          <div className="mt-5 flex h-7 items-center gap-2 overflow-hidden text-sm font-medium text-[#8fb4d6]">
            <Terminal size={15} className="shrink-0 text-[#b8ff5c]" />
            <span className="mono text-xs text-[#7c8ea2]">~/focus:</span>
            <div className="relative h-6 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32 }}
                  className="mono absolute inset-y-0 left-0 flex items-center text-xs text-[#d6e4f2] sm:text-[13px]"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-[530px] text-[15px] leading-[1.85] text-[#98a6b7] sm:text-base">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowUpRight size={17} />
            </a>
            <a
              href={profile.resumeUrl}
              className="btn btn-ghost"
              download
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#91a0b2]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-[#b8ff5c]" />
              {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" />
              Building skills, one lab at a time
            </span>
          </div>
        </motion.div>

        {/* Right visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[390px] items-center justify-center sm:min-h-[450px]"
        >
          {/* Decorative concentric rings */}
          <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#59c7ff]/15 sm:h-[400px] sm:w-[400px]" />
          <div className="pointer-events-none absolute h-[410px] w-[410px] rounded-full border border-[#b8ff5c]/10 sm:h-[480px] sm:w-[480px]" />

          {/* Sweeping radar arc */}
          <div className="radar-sweep pointer-events-none absolute h-[340px] w-[340px] rounded-full sm:h-[400px] sm:w-[400px]">
            <div className="h-2.5 w-2.5 translate-x-6 translate-y-6 rounded-full bg-[#59c7ff] shadow-[0_0_16px_#59c7ff]" />
          </div>

          {/* Main profile frame */}
          <div className="relative h-[375px] w-[min(330px,86vw)] overflow-hidden rounded-2xl border border-[#78aacd]/25 bg-gradient-to-br from-[#121e2c]/95 via-[#0b121c]/95 to-[#080d14]/95 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
            {/* Scanline shimmer */}
            <div className="scanline pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#b8ff5c]/[0.06] to-transparent" />

            {/* Card header */}
            <div className="mono flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-[10px] tracking-[0.16em] text-[#8394a8]">
              <span>PROFILE // 001</span>
              <span className="inline-flex items-center gap-1.5 text-[#b8ff5c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b8ff5c]" />
                ONLINE
              </span>
            </div>

            {/* Profile image or emblem */}
            <div className="relative flex h-[270px] flex-col items-center justify-center p-6">
              {showImage ? (
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  onError={() => setImgError(true)}
                  className="h-44 w-44 rounded-full border border-[#b8ff5c]/35 object-cover shadow-[0_0_40px_rgba(184,255,92,0.16)]"
                />
              ) : (
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#b8ff5c]/25 bg-[radial-gradient(circle,rgba(184,255,92,0.11),transparent_70%)] shadow-[0_0_55px_rgba(184,255,92,0.1)]">
                  <div className="absolute inset-2.5 rounded-full border border-dashed border-[#59c7ff]/25" />
                  <Shield
                    size={76}
                    strokeWidth={1.15}
                    className="text-[#b8ff5c]/80"
                  />
                  <span className="absolute text-5xl font-extrabold tracking-tight text-[#f0fbe2]">
                    {profile.initials}
                  </span>
                </div>
              )}

              <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1">
                <span className="mono text-[10px] tracking-[0.14em] text-[#8b9cb0]">
                  {showImage ? 'VERIFIED IDENTITY' : 'DEFENSE · RECON · LABS'}
                </span>
              </div>
            </div>

            {/* Card footer */}
            <div className="mono flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-[10px] tracking-[0.14em] text-[#aebbc9]">
              <span>{profile.name.toUpperCase()}</span>
              <span className="text-[#59c7ff]">BCA · IN</span>
            </div>
          </div>

          {/* Floating chips */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute right-0 top-10 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#dce6f1] shadow-xl sm:flex lg:-right-2"
          >
            <LockKeyhole size={15} className="text-[#b8ff5c]" />
            <span>Security mindset</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="glass absolute bottom-10 left-0 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#dce6f1] shadow-xl sm:flex lg:-left-2"
          >
            <Radar size={15} className="text-[#59c7ff]" />
            <span>Always exploring</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="mono absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] tracking-[0.18em] text-[#7c8ca0] transition-colors hover:text-[#b8ff5c] lg:inline-flex"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} className="text-[#b8ff5c]" />
      </a>
    </section>
  );
}
