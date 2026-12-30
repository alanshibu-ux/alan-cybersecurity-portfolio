import React, { useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { profile, projects, skills, timeline } from '../data/portfolio';

const COMMANDS = {
  help: () => [
    'Available commands:',
    '  whoami     — quick intro & location',
    '  skills     — tools & technologies I explore',
    '  projects   — featured builds & lab areas',
    '  journey    — education & internship path',
    '  contact    — direct links to reach me',
    '  clear      — reset terminal output',
  ],
  whoami: () => [
    `${profile.name} — ${profile.role}`,
    `Location: ${profile.location}`,
    'Status:   BCA student building practical cybersecurity skills.',
    'Ethos:    Learn continuously. Think critically. Secure responsibly.',
  ],
  skills: () => [
    'Technical Arsenal:',
    ...skills.map((s) => `  • ${s.name.padEnd(18, ' ')} [${s.type}]`),
  ],
  projects: () => [
    'Selected Work:',
    ...projects.map((p) => `  [${p.n}] ${p.title} (${p.category})`),
  ],
  journey: () => [
    'Path & Experience:',
    ...timeline.map((t) => `  • ${t.title} — ${t.org} (${t.date})`),
  ],
  contact: () => [
    `Email:    ${profile.email}`,
    `GitHub:   ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
  ],
};

const QUICK_CMDS = ['whoami', 'skills', 'projects', 'journey', 'contact'];

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'Alan-Sec Interactive Shell v1.0 — type "help" or click a command below.' },
    { type: 'input', text: 'whoami' },
    { type: 'output', lines: COMMANDS.whoami() },
  ]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([{ type: 'system', text: 'Terminal cleared. Type "help" for available commands.' }]);
      setInput('');
      return;
    }

    const handler = COMMANDS[cmd];
    const next = [
      ...history,
      { type: 'input', text: cmd },
      handler
        ? { type: 'output', lines: handler() }
        : {
            type: 'error',
            text: `Command not found: "${cmd}". Try "help" to see valid commands.`,
          },
    ];
    setHistory(next);
    setInput('');
    requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="glass overflow-hidden rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
      {/* Terminal header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1017]/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
        </div>
        <div className="mono flex items-center gap-1.5 text-[11px] text-[#8394a8]">
          <Terminal size={12} className="text-[#b8ff5c]" />
          <span>alan@kali:~</span>
        </div>
        <button
          type="button"
          onClick={() => runCommand('clear')}
          className="mono text-[10px] uppercase tracking-[0.14em] text-[#7c8ea2] transition-colors hover:text-[#b8ff5c]"
        >
          clear
        </button>
      </div>

      {/* Terminal body */}
      <div
        ref={bodyRef}
        className="mono h-[250px] space-y-2.5 overflow-y-auto bg-[#06090e]/90 p-4 text-[12px] leading-relaxed"
      >
        {history.map((entry, idx) => {
          if (entry.type === 'system') {
            return (
              <p key={idx} className="text-[#6f8298]">
                {entry.text}
              </p>
            );
          }
          if (entry.type === 'input') {
            return (
              <p key={idx} className="flex items-center gap-2 text-white">
                <span className="text-[#b8ff5c]">$</span>
                <span>{entry.text}</span>
              </p>
            );
          }
          if (entry.type === 'error') {
            return (
              <p key={idx} className="pl-4 text-[#ff8b7b]">
                {entry.text}
              </p>
            );
          }
          return (
            <div key={idx} className="space-y-0.5 pl-4 text-[#b7c7d8]">
              {entry.lines.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap">
                  {line}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Command input */}
      <form
        onSubmit={handleSubmit}
        className="mono flex items-center gap-2 border-t border-white/10 bg-[#080d14] px-4 py-3 text-[12px]"
      >
        <span className="text-[#b8ff5c]">alan@kali:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type help..."
          aria-label="Terminal command input"
          className="w-full bg-transparent text-white outline-none placeholder:text-[#516276]"
        />
      </form>

      {/* Quick command chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] bg-[#0a1018] px-4 py-2.5">
        {QUICK_CMDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="mono rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-[#9eb0c2] transition-colors hover:border-[#b8ff5c]/45 hover:text-[#b8ff5c]"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
