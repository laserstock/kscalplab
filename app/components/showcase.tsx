"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { beltItems, findItem, topTier, ui, type Locale, type Tier } from "../content";
import { ProductPhoto } from "./product-photo";

type Line = { id: string; tier: Tier };

export function Showcase({
  locale,
  tray,
  frozen,
  onSelect,
  onPreview,
}: {
  locale: Locale;
  tray: readonly Line[];
  frozen: boolean;
  onSelect: (id: string) => void;
  onPreview: () => void;
}) {
  const t = ui[locale];
  const track = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const paused = useRef(false);
  const dragging = useRef(false);
  const moved = useRef(false);
  const lastX = useRef(0);
  const frozenRef = useRef(frozen);
  frozenRef.current = frozen;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const tick = () => {
      const el = track.current;
      if (el && !paused.current && !dragging.current && !frozenRef.current && !reduce) {
        x.current -= 0.45;
        place(el);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  function place(el: HTMLElement) {
    const half = el.scrollWidth / 2;
    if (half > 0) {
      while (-x.current >= half) x.current += half;
      while (x.current > 0) x.current -= half;
    }
    el.style.transform = `translate3d(${x.current}px,0,0)`;
  }

  function nudge(direction: -1 | 1) {
    const el = track.current;
    if (!el) return;
    x.current += direction * 260;
    place(el);
  }

  const tier = topTier(tray);
  const copies = [0, 1];

  return (
    <section className="relative bg-[#f3e7d4]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#fbf6ee_0%,_#f3e6d4_52%,_#e7d3b8_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-16 flex items-end justify-center gap-3 sm:top-20 sm:gap-6">
        <Arch className="h-52 w-28 opacity-80 sm:h-72 sm:w-44" />
        <Arch className="h-64 w-36 sm:h-96 sm:w-60" warm />
        <Arch className="h-52 w-28 opacity-80 sm:h-72 sm:w-44" />
      </div>

      <header className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-3 px-5 py-4 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold bg-forest font-serif text-[1.7rem] leading-none text-ivory">
            K
          </span>
          <span className="min-w-0 leading-[1.15]">
            <span className="block font-serif text-[12px] font-semibold tracking-[0.18em] text-forest sm:text-sm">
              KOREA PREMIUM
            </span>
            <span className="mt-0.5 block font-serif text-[12px] font-semibold tracking-[0.18em] text-forest sm:text-sm">
              SCALP LAB
            </span>
          </span>
        </a>
        <div className="ml-auto flex items-center gap-5 lg:gap-6">
          <nav className="hidden items-center gap-5 text-[13px] text-forest/80 lg:flex" aria-label="Primary">
            <a className="hover:text-forest" href="#about">{t.navAbout}</a>
            <a className="hover:text-forest" href="#protocol">{t.navProtocol}</a>
            <a className="hover:text-forest" href="#packages">{t.navPackages}</a>
            <a className="hover:text-forest" href="#terms">{t.navTerms}</a>
          </nav>
          <button
            type="button"
            onClick={onPreview}
            className="shrink-0 bg-forest px-3 py-2.5 text-[12px] whitespace-nowrap text-ivory shadow-[inset_0_-2px_0_#C5A059] sm:px-4 sm:text-sm"
          >
            {t.requestCta}
          </button>
        </div>
      </header>
      <nav className="relative z-20 flex gap-4 overflow-x-auto px-5 pb-1 text-[12px] text-forest/75 lg:hidden" aria-label="Primary">
        <a href="#about">{t.navAbout}</a>
        <a href="#protocol">{t.navProtocol}</a>
        <a href="#packages">{t.navPackages}</a>
        <a href="#terms">{t.navTerms}</a>
      </nav>

      <div className="relative z-10 mx-auto max-w-3xl px-5 pt-2 text-center sm:pt-6">
        <p className="text-[11px] tracking-[0.22em] text-gold uppercase">{t.kicker}</p>
        <h1 className="mt-3 font-serif text-5xl leading-[0.95] text-forest sm:text-6xl lg:text-7xl">
          {t.heroTitle}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-forest/75 sm:text-base">
          {t.heroSub}
        </p>
      </div>

      <div
        className="relative z-10 mt-8 sm:mt-12"
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover)").matches) paused.current = true;
        }}
        onMouseLeave={() => {
          paused.current = false;
        }}
      >
        <button
          type="button"
          aria-label={t.prev}
          onClick={() => nudge(1)}
          className="absolute top-[38%] left-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/80 text-forest shadow-md backdrop-blur-sm sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label={t.next}
          onClick={() => nudge(-1)}
          className="absolute top-[38%] right-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/80 text-forest shadow-md backdrop-blur-sm sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="overflow-hidden" style={{ touchAction: "pan-y" }}>
          <div
            ref={track}
            className="flex w-max will-change-transform"
            onPointerDown={(event) => {
              if (event.pointerType === "mouse" && event.button !== 0) return;
              dragging.current = true;
              moved.current = false;
              lastX.current = event.clientX;
            }}
            onPointerMove={(event) => {
              if (!dragging.current || !track.current) return;
              const dx = event.clientX - lastX.current;
              if (Math.abs(dx) > 4) moved.current = true;
              lastX.current = event.clientX;
              x.current += dx;
              place(track.current);
            }}
            onPointerUp={() => {
              dragging.current = false;
            }}
            onPointerCancel={() => {
              dragging.current = false;
            }}
          >
            {copies.map((copy) => (
              <ul key={copy} className="flex" aria-hidden={copy === 1 || undefined} inert={copy === 1 || undefined}>
                {beltItems.map((item) => {
                  const copyText = item[locale];
                  return (
                    <li key={`${copy}-${item.id}`} className="w-[196px] shrink-0 px-2 sm:w-[240px] sm:px-3">
                      <button
                        type="button"
                        className="group w-full text-center"
                        onClick={() => {
                          if (moved.current) {
                            moved.current = false;
                            return;
                          }
                          onSelect(item.id);
                        }}
                      >
                        <span className="relative mx-auto block h-[200px] sm:h-[224px]">
                          <SilverTray />
                          <ProductPhoto
                            id={item.id}
                            alt=""
                            sizes="220px"
                            className="absolute inset-x-1 bottom-1 top-0 z-10 transition duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
                          />
                        </span>
                        <span className="mt-4 block min-h-[2.7rem] px-1 font-serif text-lg leading-tight text-forest">
                          {copyText.name}
                        </span>
                        <span className="mt-1 block min-h-[2rem] px-2 text-[11px] leading-snug text-forest/65">
                          {copyText.spec}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
        <div className="h-5 bg-[linear-gradient(180deg,#f7f1e6_0%,#e4d2b8_45%,#c9b496_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]" />
      </div>

      <div id="tray" className="relative z-10 border-t border-forest/10 bg-ivory">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-sm">
            <p className="font-serif text-2xl leading-tight text-forest sm:text-3xl">{t.dockTitle}</p>
            <p className="mt-1 text-sm text-muted">{t.dockHint}</p>
          </div>
          <div className="flex items-center gap-3">
            <TrayGlyph />
            <ul className="flex min-h-10 flex-wrap gap-1.5">
              {tray.length === 0 && <li className="text-xs tracking-wide text-muted uppercase">{t.emptyTier}</li>}
              {tray.map((line) => {
                const item = findItem(line.id);
                const name = item ? item.mark : line.id;
                return (
                  <li key={line.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(line.id)}
                      className="border border-gold/70 bg-white px-2 py-1 text-[11px] tracking-wide text-forest"
                    >
                      {name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="border border-forest/15 bg-white px-4 py-2 text-right">
              <p className="text-[10px] tracking-[0.16em] text-muted uppercase">{t.itemsLabel}</p>
              <p className="font-serif text-3xl leading-none text-forest">{String(tray.length).padStart(2, "0")}</p>
              <p className="mt-1 text-[11px] text-forest/70">{tier ? t.tierShort[tier] : t.emptyTier}</p>
            </div>
            <button
              type="button"
              onClick={onPreview}
              className="bg-forest px-4 py-3 text-left text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059] transition hover:bg-forest-deep"
            >
              {t.preview}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Arch({ className, warm = false }: { className?: string; warm?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-t-[999px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.55)] ${className ?? ""}`}
    >
      <div
        className={`absolute inset-0 ${warm ? "bg-[radial-gradient(circle_at_50%_28%,#fffaf3_0%,#f0ddc2_46%,#e4c89a_100%)]" : "bg-[linear-gradient(180deg,#f8f1e6,#e7d4ba)]"}`}
      />
      <div className="absolute inset-3 rounded-t-[999px] shadow-[inset_0_-30px_50px_rgba(197,160,89,0.16)]" />
    </div>
  );
}

function SilverTray() {
  return (
    <span className="absolute inset-x-1 bottom-0 z-0 block h-11 rounded-[1.35rem] border border-white/90 bg-[linear-gradient(180deg,#fbfcfd_0%,#e4e8ec_12%,#c5ccd3_28%,#9aa3ac_46%,#e8ecef_62%,#8d969e_100%)] shadow-[0_22px_22px_-14px_rgba(19,38,28,0.7),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-7px_10px_rgba(55,64,72,0.28)]">
      <span className="absolute inset-x-5 top-[3px] h-2 rounded-full bg-white/70" />
      <span className="absolute inset-x-3 bottom-1.5 h-px bg-white/40" />
    </span>
  );
}

function TrayGlyph() {
  return (
    <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden>
      <ellipse cx="32" cy="24" rx="26" ry="10" fill="#d9d4c8" />
      <ellipse cx="32" cy="20" rx="26" ry="10" fill="url(#trayMetal)" />
      <ellipse cx="32" cy="18" rx="16" ry="4" fill="#fff" opacity="0.45" />
      <defs>
        <linearGradient id="trayMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f5f0" />
          <stop offset="1" stopColor="#b9b4a8" />
        </linearGradient>
      </defs>
    </svg>
  );
}
