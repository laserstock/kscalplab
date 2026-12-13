import { useId } from "react";

export function ProductArt({ id, className = "" }: { id: string; className?: string }) {
  const gid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 208" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${gid}-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f4ee" />
          <stop offset="0.45" stopColor="#c5c8cc" />
          <stop offset="1" stopColor="#8e9398" />
        </linearGradient>
        <linearGradient id={`${gid}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4c98a" />
          <stop offset="1" stopColor="#a7843e" />
        </linearGradient>
        <linearGradient id={`${gid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf3" />
          <stop offset="0.4" stopColor="#e7dcc8" />
          <stop offset="1" stopColor="#cbb892" />
        </linearGradient>
      </defs>
      {id === "analyzer" && <Analyzer gid={gid} />}
      {id === "scaler" && <Bottle gid={gid} liquid="#6e8f78" cap="dropper" />}
      {id === "shampoo" && <Bottle gid={gid} liquid="#d8c4a4" cap="pump" tall />}
      {id === "ampoule" && <Ampoule gid={gid} />}
      {id === "tonic" && <Bottle gid={gid} liquid="#c9ddd2" cap="spray" />}
      {(id === "kit" || id === "pro" || id === "distributor") && <Kit gid={gid} />}
    </svg>
  );
}

function Analyzer({ gid }: { gid: string }) {
  return (
    <g>
      <rect x="58" y="28" width="84" height="150" rx="28" fill={`url(#${gid}-silver)`} />
      <rect x="70" y="46" width="60" height="36" rx="8" fill="#13261c" />
      <circle cx="100" cy="64" r="10" fill={`url(#${gid}-gold)`} />
      <circle cx="100" cy="64" r="5" fill="#1c2428" />
      <rect x="78" y="96" width="44" height="22" rx="4" fill="#24312c" />
      <path d="M86 104h28M86 110h18" stroke="#c5a059" strokeWidth="1.4" />
      <rect x="88" y="168" width="24" height="28" rx="6" fill="#5e656b" />
      <circle cx="100" cy="188" r="16" fill="none" stroke={`url(#${gid}-gold)`} strokeWidth="3" />
    </g>
  );
}

function Bottle({
  gid,
  liquid,
  cap,
  tall = false,
}: {
  gid: string;
  liquid: string;
  cap: "dropper" | "pump" | "spray";
  tall?: boolean;
}) {
  const top = tall ? 36 : 48;
  const bodyH = tall ? 150 : 132;
  return (
    <g>
      {cap === "pump" && (
        <g>
          <rect x="90" y="16" width="20" height="22" rx="3" fill="#2a2e2c" />
          <path d="M108 24h22a6 6 0 0 1 0 12h-18" fill="#2a2e2c" />
        </g>
      )}
      {cap === "dropper" && (
        <g>
          <rect x="92" y="18" width="16" height="28" rx="4" fill="#1c1f1e" />
          <rect x="96" y="8" width="8" height="14" rx="3" fill="#3a3f3c" />
        </g>
      )}
      {cap === "spray" && (
        <g>
          <rect x="90" y="22" width="20" height="18" rx="3" fill="#2a2e2c" />
          <path d="M110 28h16" stroke="#2a2e2c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="132" cy="28" r="3" fill="#c5a059" />
        </g>
      )}
      <rect x="62" y={top} width="76" height={bodyH} rx="18" fill={`url(#${gid}-glass)`} />
      <rect x="70" y={top + 36} width="60" height={bodyH - 52} rx="10" fill={liquid} opacity="0.85" />
      <rect x="74" y={top + 8} width="10" height={bodyH - 24} rx="5" fill="#fff" opacity="0.35" />
      <rect x="78" y={top + bodyH - 46} width="44" height="18" rx="2" fill="#13261c" />
      <path d="M84 166h28" stroke="#c5a059" strokeWidth="1.2" />
    </g>
  );
}

function Ampoule({ gid }: { gid: string }) {
  return (
    <g>
      <rect x="94" y="18" width="12" height="22" rx="3" fill={`url(#${gid}-gold)`} />
      <path d="M78 40h44l10 18v112a16 16 0 0 1-16 16H84a16 16 0 0 1-16-16V58z" fill={`url(#${gid}-glass)`} />
      <path d="M74 78h52v92a12 12 0 0 1-12 12H86a12 12 0 0 1-12-12z" fill="#1f4a38" opacity="0.82" />
      <rect x="86" y="48" width="8" height="90" rx="4" fill="#fff" opacity="0.28" />
      <rect x="86" y="96" width="28" height="14" fill="#f9f8f4" />
      <path d="M90 102h18" stroke="#c5a059" strokeWidth="1.2" />
    </g>
  );
}

function Kit({ gid }: { gid: string }) {
  return (
    <g>
      <rect x="34" y="78" width="52" height="112" rx="14" fill={`url(#${gid}-silver)`} />
      <circle cx="60" cy="118" r="12" fill="#13261c" />
      <circle cx="60" cy="118" r="6" fill={`url(#${gid}-gold)`} />
      <rect x="96" y="48" width="40" height="142" rx="12" fill={`url(#${gid}-glass)`} />
      <rect x="102" y="86" width="28" height="80" rx="8" fill="#d8c4a4" />
      <rect x="142" y="78" width="28" height="112" rx="10" fill="#1f4a38" opacity="0.9" />
      <rect x="148" y="70" width="16" height="14" rx="2" fill={`url(#${gid}-gold)`} />
    </g>
  );
}
