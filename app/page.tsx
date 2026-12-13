"use client";

import { useCallback, useEffect, useState } from "react";
import { faqs, type Locale, type Tier } from "./content";
import { InspectModal } from "./components/inspect-modal";
import { ReceiptModal } from "./components/receipt-modal";
import { Showcase } from "./components/showcase";
import { Trust } from "./components/trust";

type Line = { id: string; tier: Tier };

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.en.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tier, setTier] = useState<Tier>("trial");
  const [tray, setTray] = useState<Line[]>([]);
  const [receiptOpen, setReceiptOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale === "kr" ? "ko" : "en";
  }, [locale]);

  const closeInspect = useCallback(() => setActiveId(null), []);
  const closeReceipt = useCallback(() => setReceiptOpen(false), []);

  function remember(id: string, nextTier: Tier) {
    setTray((current) => {
      const index = current.findIndex((line) => line.id === id);
      if (index === -1) return [...current, { id, tier: nextTier }];
      const next = current.slice();
      next[index] = { id, tier: nextTier };
      return next;
    });
  }

  function openProduct(id: string) {
    const existing = tray.find((line) => line.id === id);
    setTier(existing?.tier ?? (id === "distributor" || id === "pro" ? "volume" : "trial"));
    setActiveId(id);
  }

  const added = tray.some((line) => line.id === activeId && line.tier === tier);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <Showcase
        locale={locale}
        tray={tray}
        frozen={activeId !== null || receiptOpen}
        onSelect={openProduct}
        onPreview={() => setReceiptOpen(true)}
      />
      <Trust
        locale={locale}
        onLocale={setLocale}
        onAddPackage={(id, packageTier) => {
          remember(id, packageTier);
          setReceiptOpen(true);
        }}
      />
      {activeId && (
        <InspectModal
          locale={locale}
          productId={activeId}
          tier={tier}
          added={added}
          onTier={setTier}
          onClose={closeInspect}
          onSwitch={openProduct}
          onAdd={() => remember(activeId, tier)}
          onWholesale={() => {
            remember(activeId, tier);
            setActiveId(null);
            setReceiptOpen(true);
          }}
        />
      )}
      {receiptOpen && <ReceiptModal locale={locale} lines={tray} onClose={closeReceipt} />}
    </main>
  );
}
