export function LabTray({ className = "inset-x-2" }: { className?: string }) {
  return (
    <>
      <span
        className={`pointer-events-none absolute bottom-0 z-[1] h-[5px] rounded-[100%] bg-[rgba(19,38,28,0.45)] blur-[1px] ${className}`}
      />
      <span className={`pointer-events-none absolute bottom-0 z-10 h-[34px] ${className}`} aria-hidden>
        <span className="absolute inset-0 bg-[linear-gradient(180deg,#c5d0d6_0%,#6d787f_28%,#e4ebef_62%,#3e484e_100%)] [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]" />
        <span className="absolute inset-x-[5%] top-[4px] h-[18px] bg-[linear-gradient(180deg,#2a3338_0%,#7e8b92_26%,#e8eef1_68%,#c3ced4_100%)] shadow-[inset_0_8px_6px_rgba(16,22,26,0.55)] [clip-path:polygon(5%_0,95%_0,100%_100%,0_100%)]" />
        <span className="absolute inset-x-[18%] top-[10px] h-px bg-white/70" />
      </span>
      <span
        className={`pointer-events-none absolute bottom-0 z-30 h-[9px] bg-[linear-gradient(180deg,#f4f7f8_0%,#c5d0d6_36%,#3e484e_100%)] shadow-[0_1px_0_rgba(255,255,255,0.85)] [clip-path:polygon(1%_0,99%_0,100%_100%,0_100%)] ${className}`}
      />
    </>
  );
}

export function TrayGlyph() {
  return (
    <svg viewBox="0 0 72 28" className="h-7 w-16 shrink-0" aria-hidden>
      <ellipse cx="36" cy="25" rx="26" ry="2.2" fill="rgba(19,38,28,0.5)" />
      <path d="M10 10h52l6 10H4z" fill="url(#dockRim)" />
      <path d="M14 12h44l4 6H10z" fill="url(#dockBed)" />
      <path d="M18 13.2h36" stroke="#fff" strokeOpacity="0.75" strokeWidth="1" />
      <path d="M8 20h56" stroke="#f4f7f8" strokeWidth="1.4" />
      <defs>
        <linearGradient id="dockRim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#8d98a0" />
          <stop offset="1" stopColor="#566066" />
        </linearGradient>
        <linearGradient id="dockBed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5c666d" />
          <stop offset="0.45" stopColor="#f5f8f9" />
          <stop offset="1" stopColor="#c5ced3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
