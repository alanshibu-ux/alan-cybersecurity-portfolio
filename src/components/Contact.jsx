import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import SectionLabel from './SectionLabel';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio enquiry');
    const body = encodeURIComponent(
      `Hi ${profile.firstName},\n\n${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section-wrap section-pad">
      <SectionLabel number="05">GET IN TOUCH</SectionLabel>

      <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-[clamp(32px,4.4vw,48px)] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">
            Let&apos;s make the
            <br />
            <span className="gradient-text">digital world safer.</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#98a6b7]">
            Open to conversations, learning opportunities, collaborations, and
            entry-level cybersecurity roles.
          </p>

          <div className="mt-8 space-y-3">
            {/* Email card with copy button */}
            <div className="glass flex items-center gap-3 rounded-xl p-3.5 transition-colors hover:border-[#b8ff5c]/35">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 flex-1 items-center gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#59c7ff]/10 text-[#59c7ff]">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="mono block text-[10px] tracking-[0.15em] text-[#8394a8]">
                    EMAIL ME
                  </span>
                  <strong className="block truncate text-sm font-semibold text-white">
                    {profile.email}
                  </strong>
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-[#cbd7e3] transition-colors hover:border-[#b8ff5c]/45 hover:text-[#b8ff5c]"
              >
                {copied ? <Check size={14} className="text-[#b8ff5c]" /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass group flex items-center gap-3.5 rounded-xl p-3.5 transition-colors hover:border-[#b8ff5c]/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#59c7ff]/10 text-[#59c7ff]">
                <Linkedin size={18} />
              </span>
              <span className="flex-1">
                <span className="mono block text-[10px] tracking-[0.15em] text-[#8394a8]">
                  LINKEDIN
                </span>
                <strong className="text-sm font-semibold text-white">
                  {profile.linkedinHandle}
                </strong>
              </span>
              <ArrowUpRight
                size={17}
                className="text-[#7c8ea2] transition-colors group-hover:text-[#b8ff5c]"
              />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="glass group flex items-center gap-3.5 rounded-xl p-3.5 transition-colors hover:border-[#b8ff5c]/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#59c7ff]/10 text-[#59c7ff]">
                <Github size={18} />
              </span>
              <span className="flex-1">
                <span className="mono block text-[10px] tracking-[0.15em] text-[#8394a8]">
                  GITHUB
                </span>
                <strong className="text-sm font-semibold text-white">
                  {profile.githubHandle}
                </strong>
              </span>
              <ArrowUpRight
                size={17}
                className="text-[#7c8ea2] transition-colors group-hover:text-[#b8ff5c]"
              />
            </a>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#90a0b2]">
            <MapPin size={15} className="text-[#b8ff5c]" />
            <span>{profile.location}</span>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="glass flex flex-col gap-4 rounded-2xl p-6 sm:p-7"
        >
          <div className="mono mb-1 flex items-center justify-between text-[10px] tracking-[0.16em] text-[#8394a8]">
            <span>MESSAGE // 001</span>
            <span className="status-dot" />
          </div>

          <label className="flex flex-col gap-2 text-xs font-medium text-[#b9c7d5]">
            Your name
            <input
              name="name"
              placeholder="Alex Rivera"
              required
              className="rounded-lg border border-white/15 bg-[#05090f]/80 px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#556578] focus:border-[#b8ff5c]/55"
            />
          </label>

          <label className="flex flex-col gap-2 text-xs font-medium text-[#b9c7d5]">
            Email address
            <input
              name="email"
              type="email"
              placeholder="alex@example.com"
              required
              className="rounded-lg border border-white/15 bg-[#05090f]/80 px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#556578] focus:border-[#b8ff5c]/55"
            />
          </label>

          <label className="flex flex-col gap-2 text-xs font-medium text-[#b9c7d5]">
            Subject
            <input
              name="subject"
              placeholder="Let's connect"
              required
              className="rounded-lg border border-white/15 bg-[#05090f]/80 px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#556578] focus:border-[#b8ff5c]/55"
            />
          </label>

          <label className="flex flex-col gap-2 text-xs font-medium text-[#b9c7d5]">
            Message
            <textarea
              name="message"
              rows={4}
              placeholder="Tell me what you have in mind..."
              required
              className="resize-y rounded-lg border border-white/15 bg-[#05090f]/80 px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#556578] focus:border-[#b8ff5c]/55"
            />
          </label>

          <button type="submit" className="btn btn-primary mt-1 w-full">
            Send message <Send size={16} />
          </button>

          {sent && (
            <p className="text-xs font-medium text-[#b8ff5c]">
              Your email app should open with the message ready to send.
            </p>
          )}
          <p className="text-[11px] leading-relaxed text-[#718296]">
            This form opens your default email client. No data is stored on this
            site.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
