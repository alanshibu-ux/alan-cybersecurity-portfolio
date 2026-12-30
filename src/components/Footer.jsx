import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-white/10">
        <div className="section-wrap flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#b8ff5c]/25 bg-[#b8ff5c]/[0.07] text-lg font-extrabold text-white">
              {profile.initials}
              <span className="text-[#b8ff5c]">.</span>
            </span>
            <span className="leading-none">
              <span className="block text-[11px] font-extrabold tracking-[0.2em] text-white">
                {profile.name.toUpperCase()}
              </span>
              <span className="mono mt-1 block text-[10px] tracking-[0.16em] text-[#8394a8]">
                CYBERSECURITY
              </span>
            </span>
          </a>

          <p className="text-xs text-[#8898ab]">
            Curious by nature. Security-minded by choice.
          </p>

          <div className="flex items-center gap-4">
            <span className="mono text-[11px] text-[#7c8ea2]">
              © {new Date().getFullYear()} {profile.name.toUpperCase()}
            </span>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#b8ff5c] transition-colors hover:border-[#b8ff5c]/45"
            >
              <ChevronUp size={16} />
            </a>
          </div>
        </div>
      </footer>

      {showTop && (
        <a
          href="#home"
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-[#b8ff5c]/35 bg-[#0b131d]/90 text-[#b8ff5c] shadow-lg backdrop-blur-md transition-transform hover:-translate-y-1"
        >
          <ChevronUp size={19} />
        </a>
      )}
    </>
  );
}
