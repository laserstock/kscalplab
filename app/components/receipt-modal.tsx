"use client";

import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { findItem, quoteText, ui, whatsappHref, type Locale, type Tier } from "../content";

type Line = { id: string; tier: Tier };

export function ReceiptModal({
  locale,
  lines,
  onClose,
}: {
  locale: Locale;
  lines: readonly Line[];
  onClose: () => void;
}) {
  const t = ui[locale];
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);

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

  const valid = useMemo(() => {
    const contactOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || contact.replace(/\D/g, "").length >= 8;
    return name.trim().length > 1 && company.trim().length > 1 && country.trim().length > 1 && contactOk;
  }, [name, company, country, contact]);

  const href = whatsappHref(
    quoteText(locale, lines, {
      name: name.trim(),
      company: company.trim(),
      country: country.trim(),
      contact: contact.trim(),
    }),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <button type="button" aria-label={t.close} className="absolute inset-0 bg-forest/55" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="receipt-title"
        className="relative max-h-[100dvh] w-full max-w-lg overflow-y-auto bg-[#f6f1e6] px-6 py-7 shadow-2xl sm:px-8"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12px 0, transparent 10px, #f6f1e6 11px), radial-gradient(circle at right 0, transparent 10px, #f6f1e6 11px)",
        }}
      >
        <button type="button" onClick={onClose} className="absolute top-4 right-4 text-forest" aria-label={t.close}>
          <X className="h-4 w-4" />
        </button>
        <p className="text-center text-[11px] tracking-[0.28em] text-forest/70">{t.receiptKicker}</p>
        <h2 id="receipt-title" className="mt-2 text-center font-serif text-3xl leading-tight text-forest">
          {t.receiptTitle}
        </h2>
        <div className="my-4 border-t border-dashed border-forest/30" />
        {lines.length === 0 ? (
          <p className="text-sm leading-relaxed text-muted">{t.receiptEmpty}</p>
        ) : (
          <ul className="space-y-3">
            {lines.map((line) => {
              const item = findItem(line.id);
              if (!item) return null;
              return (
                <li key={line.id} className="text-sm">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-forest">{item[locale].name}</span>
                    <span className="shrink-0 text-[11px] tracking-wide text-forest/70 uppercase">{item.mark}</span>
                  </span>
                  <span className="mt-1 block text-xs text-muted">{t.tierName[line.tier]}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-forest/75">
                    {t.moqHead}: {t.tierNote[line.tier]}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <div className="my-4 border-t border-dashed border-forest/30" />
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (lines.length === 0 || !valid) {
              setError(true);
              return;
            }
            setError(false);
            setSent(true);
            window.open(href, "_blank", "noopener,noreferrer");
          }}
        >
          <p className="text-[11px] tracking-[0.16em] text-forest/60 uppercase">{t.buyer}</p>
          <Field label={t.name} value={name} onChange={setName} />
          <Field label={t.company} value={company} onChange={setCompany} />
          <Field label={t.country} value={country} onChange={setCountry} />
          <Field label={t.contact} value={contact} onChange={setContact} placeholder={t.contactPh} />
          {error && <p className="text-sm text-[#7a3b2e]">{t.required}</p>}
          <button
            type="submit"
            className="mt-1 bg-forest px-4 py-3 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059] disabled:opacity-50"
            disabled={lines.length === 0}
          >
            {t.send}
          </button>
          {sent && (
            <a href={href} target="_blank" rel="noreferrer" className="text-center text-sm text-forest underline">
              {t.sent}
            </a>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-xs text-forest/70">
      {label}
      <input
        required
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full border border-forest/15 bg-white px-3 py-2 text-sm text-forest outline-none"
      />
    </label>
  );
}
