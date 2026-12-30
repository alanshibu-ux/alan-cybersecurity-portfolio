import React from 'react';

export default function SectionLabel({ number, children }) {
  return (
    <div className="mono mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#a7b6c7]">
      <span className="font-medium text-[#b8ff5c]">{number}</span>
      <span className="h-px w-9 bg-[#b8ff5c]/45" />
      <span>{children}</span>
    </div>
  );
}
