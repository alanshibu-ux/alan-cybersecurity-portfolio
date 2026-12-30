import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/portfolio';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offset = window.scrollY + 180;
      let current = '';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-white/10 bg-[#070a0f]/88 backdrop-blur-xl'
          : 'border-white/[0.06] bg-[#070a0f]/70 backdrop-blur-md'
      }`}
    >
      <div className="section-wrap flex h-[76px] items-center justify-between">
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label="Go to top"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#b8ff5c]/30 bg-[#b8ff5c]/[0.08] text-xl font-extrabold tracking-tighter text-white transition-transform duration-200 group-hover:scale-105">
            {profile.initials}
            <span className="text-[#b8ff5c]">.</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[12px] font-extrabold tracking-[0.2em] text-white">
              {profile.name.toUpperCase()}
            </span>
            <span className="mono mt-1.5 text-[10px] tracking-[0.18em] text-[#8c9aab]">
              CYBERSECURITY
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#b8ff5c]'
                    : 'text-[#aebbc9] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#b8ff5c]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#b8ff5c]/40 bg-[#b8ff5c]/[0.06] px-4 py-2 text-[13px] font-semibold text-[#b8ff5c] transition-all hover:bg-[#b8ff5c] hover:text-[#0b1106]"
          >
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#b8ff5c] to-[#59c7ff]"
      />

      {/* Mobile menu */}
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-[#070a0f]/98 px-5 py-5 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  active === item.id
                    ? 'bg-[#b8ff5c]/10 text-[#b8ff5c]'
                    : 'text-[#c2ceda] hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-3 w-full"
            >
              Let&apos;s talk <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.nav>
      )}
    </header>
  );
}
