"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import Image from "next/image";
import { beltItems, certificates, findItem, productImage, tiers, ui, type Locale, type Tier } from "../content";
import { ProductPhoto } from "./product-photo";

export function InspectModal({
  locale,
  productId,
  tier,
  added,
  onTier,
  onClose,
  onAdd,
  onWholesale,
  onSwitch,
}: {
  locale: Locale;
  productId: string;
  tier: Tier;
  added: boolean;
  onTier: (tier: Tier) => void;
  onClose: () => void;
  onAdd: () => void;
  onWholesale: () => void;
  onSwitch: (id: string) => void;
}) {
  const item = findItem(productId);
  const t = ui[locale];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!item) return null;
  const copy = item[locale];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation">
      <button type="button" aria-label={t.close} className="absolute inset-0 bg-forest/55" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inspect-title"
        className="relative grid max-h-[100dvh] w-full max-w-5xl overflow-y-auto bg-ivory shadow-2xl sm:max-h-[92dvh] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-forest"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">{t.close}</span>
        </button>
        <div className="relative flex flex-col bg-[linear-gradient(180deg,#f7f1e6,#e7dccb)] p-6 sm:p-8">
          <div className="relative mx-auto h-80 w-full max-w-xs">
            <ProductPhoto
              id={item.id}
              alt={copy.name}
              sizes="320px"
              className="absolute inset-x-0 bottom-10 top-0"
            />
            <span className="absolute inset-x-3 bottom-1 block h-12 rounded-[1.5rem] border border-white/90 bg-[linear-gradient(180deg,#fbfcfd_0%,#d5dbe1_22%,#a7b0b8_48%,#e7ebef_64%,#8f989f_100%)] shadow-[0_22px_22px_-16px_rgba(19,38,28,0.75),inset_0_1px_0_#fff,inset_0_-8px_10px_rgba(55,64,72,0.28)]">
              <span className="absolute inset-x-6 top-1 h-2 rounded-full bg-white/70" />
            </span>
          </div>
          <ul className="mt-6 grid grid-cols-6 gap-2">
            {beltItems.map((thumb) => (
              <li key={thumb.id}>
                <button
                  type="button"
                  aria-label={thumb[locale].name}
                  aria-current={thumb.id === item.id ? "true" : undefined}
                  onClick={() => onSwitch(thumb.id)}
                  className={`block w-full border bg-white/70 p-1 ${thumb.id === item.id ? "border-gold" : "border-transparent"}`}
                >
                  <span className="relative block h-14 w-full">
                    <Image src={productImage(thumb.id)} alt="" fill sizes="72px" className="object-contain" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">{copy.spec}</p>
          <h2 id="inspect-title" className="mt-2 font-serif text-4xl leading-none text-forest">
            {copy.name}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{copy.detail}</p>
          <p className="mt-5 text-[11px] tracking-[0.16em] text-forest/60 uppercase">{t.roleLabel}</p>
          <p className="mt-1 text-sm text-forest">{copy.role}</p>
          <p className="mt-5 text-[11px] tracking-[0.16em] text-forest/60 uppercase">{t.activesLabel}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {copy.actives.map((active) => (
              <li key={active} className="bg-white px-2.5 py-1 text-[12px] text-forest">
                {active}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[11px] tracking-[0.16em] text-forest/60 uppercase">{t.certsLabel}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {certificates.map((cert) => (
              <li key={cert} className="border border-gold/80 px-2.5 py-1 text-[11px] tracking-wide text-forest uppercase">
                {cert}
              </li>
            ))}
          </ul>
          <fieldset className="mt-6">
            <legend className="text-[11px] tracking-[0.16em] text-forest/60 uppercase">{t.chooseTier}</legend>
            <div className="mt-2 grid gap-2">
              {tiers.map((option) => (
                <label
                  key={option}
                  className={`cursor-pointer border px-3 py-3 ${tier === option ? "border-forest bg-white" : "border-forest/10 bg-white/50"}`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="b2b-tier"
                      className="mt-1 accent-[#13261c]"
                      checked={tier === option}
                      onChange={() => onTier(option)}
                    />
                    <span>
                      <span className="block text-sm text-forest">{t.tierName[option]}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{t.tierNote[option]}</span>
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={onAdd}
              className="bg-forest px-4 py-3 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
            >
              {added ? t.addedTray : t.addTray}
            </button>
            <button
              type="button"
              onClick={onWholesale}
              className="border border-forest/15 bg-white px-4 py-3 text-sm text-forest"
            >
              {t.requestPrice}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
