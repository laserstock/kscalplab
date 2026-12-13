"use client";

import { useState } from "react";
import { catalog, faqs, steps, terms, ui, type Locale, type Tier } from "../content";

const packageIds = ["kit", "pro", "distributor"] as const;

export function Trust({
  locale,
  onLocale,
  onAddPackage,
}: {
  locale: Locale;
  onLocale: (locale: Locale) => void;
  onAddPackage: (id: string, tier: Tier) => void;
}) {
  const t = ui[locale];
  const [open, setOpen] = useState(0);
  const packages = packageIds.map((id) => catalog.find((item) => item.id === id)!);

  return (
    <>
      <section id="about" className="scroll-mt-24 border-t border-forest/10 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t.aboutEyebrow}</p>
          <div>
            <h2 className="font-serif text-4xl leading-tight text-forest sm:text-5xl">{t.aboutTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{t.aboutBody}</p>
          </div>
        </div>
      </section>

      <section id="protocol" className="scroll-mt-24 bg-ivory">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t.protocolEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight text-forest sm:text-5xl">{t.protocolTitle}</h2>
          <p className="mt-4 max-w-xl text-sm text-muted">{t.protocolLede}</p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps[locale].map((step) => (
              <li key={step.n} className="border border-forest/10 bg-white p-5">
                <p className="font-serif text-3xl text-gold">{step.n}</p>
                <h3 className="mt-3 font-serif text-2xl text-forest">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t.packagesEyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">{t.packagesTitle}</h2>
          <p className="mt-4 max-w-xl text-sm text-muted">{t.packagesLede}</p>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {packages.map((pack) => {
              const copy = pack[locale];
              const tier: Tier = pack.id === "kit" ? "trial" : "volume";
              return (
                <li
                  key={pack.id}
                  className={`flex flex-col border p-6 ${pack.popular ? "border-gold bg-ivory" : "border-forest/10"}`}
                >
                  {pack.popular && (
                    <p className="text-[11px] tracking-[0.16em] text-gold uppercase">{t.popular}</p>
                  )}
                  <h3 className="mt-2 font-serif text-3xl text-forest">{copy.name}</h3>
                  <p className="mt-2 text-sm text-muted">{copy.detail}</p>
                  <ul className="mt-5 space-y-2 text-sm text-forest">
                    {copy.actives.map((point) => (
                      <li key={point} className="border-t border-forest/10 pt-2">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onAddPackage(pack.id, tier)}
                    className="mt-6 bg-forest px-4 py-3 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
                  >
                    {t.addPackage}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="terms" className="scroll-mt-24 bg-ivory">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t.termsEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl text-forest sm:text-5xl">{t.termsTitle}</h2>
          <dl className="mt-10 border border-forest/10 bg-white">
            {terms[locale].map(([term, detail]) => (
              <div key={term} className="grid gap-1 border-b border-forest/10 px-5 py-4 last:border-b-0 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium text-forest">{term}</dt>
                <dd className="text-sm leading-relaxed text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-12 font-serif text-3xl text-forest">{t.faqTitle}</h3>
          <div className="mt-4 border border-forest/10 bg-white">
            {faqs[locale].map((faq, index) => {
              const expanded = open === index;
              return (
                <div key={faq.q} className="border-b border-forest/10 last:border-b-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm text-forest"
                  >
                    {faq.q}
                    <span aria-hidden className="text-gold">{expanded ? "–" : "+"}</span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-sm leading-relaxed text-muted">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-forest/10 bg-forest text-ivory">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-xl tracking-[0.14em]">KOREA PREMIUM SCALP LAB</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/80">{t.footer}</p>
            <p className="mt-2 text-xs text-ivory/60">{t.trade}</p>
          </div>
          <div className="flex items-center gap-2 self-end text-xs">
            <span className="sr-only">{t.langLabel}</span>
            <button
              type="button"
              aria-pressed={locale === "en"}
              onClick={() => onLocale("en")}
              className={`px-2 py-1 ${locale === "en" ? "text-gold" : "text-ivory/60"}`}
            >
              EN
            </button>
            <span className="text-ivory/30">|</span>
            <button
              type="button"
              aria-pressed={locale === "kr"}
              onClick={() => onLocale("kr")}
              className={`px-2 py-1 ${locale === "kr" ? "text-gold" : "text-ivory/60"}`}
            >
              KR
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
