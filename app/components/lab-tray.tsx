export function LabTray({ className = "inset-x-2" }: { className?: string }) {
  return (
    <>
      <span className={`pointer-events-none absolute bottom-0 z-0 h-[28px] ${className}`}>
        <span className="absolute inset-x-5 bottom-0 h-[4px] rounded-[100%] bg-[rgba(19,38,28,0.55)]" />
        <span className="absolute inset-x-0 bottom-[5px] h-[18px] rounded-[999px] bg-[linear-gradient(180deg,#ffffff_0%,#b4bec4_28%,#f7fafb_46%,#566066_100%)] p-[2px] shadow-[inset_0_1px_0_#fff,0_1px_0_rgba(255,255,255,0.65)]">
          <span className="block h-full rounded-[999px] bg-[linear-gradient(180deg,#5d676e_0%,#d5dfe3_18%,#f8fbfc_46%,#c5ced3_100%)] shadow-[inset_0_5px_5px_rgba(22,30,36,0.55),inset_0_-2px_3px_rgba(255,255,255,0.75)]" />
        </span>
      </span>
      <span
        className={`pointer-events-none absolute bottom-[6px] z-20 h-[5px] rounded-[999px] bg-[linear-gradient(180deg,rgba(255,255,255,0.2),#e7eef1_40%,#7c878e)] shadow-[0_1px_0_rgba(255,255,255,0.9)] ${className}`}
      />
    </>
  );
}

export function TrayGlyph() {
  return (
    <svg viewBox="0 0 72 26" className="h-6 w-16 shrink-0" aria-hidden>
      <ellipse cx="36" cy="23" rx="26" ry="2" fill="rgba(19,38,28,0.55)" />
      <rect x="6" y="8" width="60" height="12" rx="6" fill="url(#dockRim)" />
      <rect x="9" y="10.5" width="54" height="7" rx="3.5" fill="url(#dockBed)" />
      <rect x="16" y="11.2" width="40" height="1" rx="0.5" fill="#fff" opacity="0.75" />
      <defs>
        <linearGradient id="dockRim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#8d98a0" />
          <stop offset="0.55" stopColor="#f2f6f7" />
          <stop offset="1" stopColor="#566066" />
        </linearGradient>
        <linearGradient id="dockBed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d676e" />
          <stop offset="0.4" stopColor="#f7fafb" />
          <stop offset="1" stopColor="#c5ced3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
