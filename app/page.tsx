"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  Droplets,
  Factory,
  FlaskConical,
  Leaf,
  Menu,
  MessageCircle,
  Microscope,
  ScanLine,
  Wind,
  X,
} from "lucide-react";

const links = [
  { href: "#why", label: "Why K-Head Spa" },
  { href: "#protocol", label: "4-Step Protocol" },
  { href: "#packages", label: "Turn-Key Packages" },
  { href: "#lineup", label: "Lineup" },
  { href: "#policy", label: "B2B Policy & FAQ" },
] as const;

const badges = [
  "100% Made in Korea",
  "CGMP & ISO 22716 Facility",
  "OEM / Private Label Ready",
  "Worldwide Express Shipping",
] as const;

const metrics = [
  {
    figure: "80%+",
    text: "of hair loss begins with scalp inflammation",
  },
  {
    figure: "3×",
    text: "Higher Salon Ticket Price vs. standard wash",
  },
  {
    figure: "4–8",
    text: "Week High Reorder Cycle",
  },
] as const;

const steps = [
  {
    icon: Microscope,
    title: "500× Microscopic Diagnosis",
    detail: "Visualizing pores, sebum, and scalp erythema",
  },
  {
    icon: Leaf,
    title: "Deep Scaling & Detox",
    detail: "Botanical exfoliation & follicle clearing",
  },
  {
    icon: Activity,
    title: "Circulation & Meridian Therapy",
    detail: "Scalp blood-flow stimulation",
  },
  {
    icon: FlaskConical,
    title: "Targeted Nutrient Infusion",
    detail: "Chemical-free anti-hair loss ampoules & tonics",
  },
] as const;

const packages = [
  {
    name: "Salon Starter Kit",
    summary: "A complete first chair for a single treatment room.",
    items: [
      "1× 500× Diagnostic Device",
      "50 Sets Scalp Care",
      "English Consultation Guide",
    ],
    category: "Salon Starter Kit",
    popular: false,
  },
  {
    name: "Pro Head Spa Clinic Pack",
    summary: "The working clinic setup for a full head spa menu.",
    items: [
      "2× 500× Devices",
      "All-in-One Scalp Care Machine",
      "200 Sets Consumables",
      "Clinical Manual",
    ],
    category: "Pro Head Spa Clinic Pack",
    popular: true,
  },
  {
    name: "Regional Distributor Pack",
    summary: "Demo devices, volume supply, and private-label customization.",
    items: [
      "Demo Devices",
      "MOQ 500+ Units",
      "OEM / Private Label Customization",
    ],
    category: "Regional Distributor Pack",
    popular: false,
  },
] as const;

const cosmetics = [
  {
    icon: Droplets,
    name: "Anti-Hair Loss Shampoo",
    detail: "Daily functional cleanse between in-salon visits.",
    tags: ["Caffeine", "Biotin", "Panthenol"],
  },
  {
    icon: Leaf,
    name: "Exfoliating Scaler",
    detail: "Botanical scaling step for follicle clearing.",
    tags: ["Salicylic Acid", "Centella Asiatica"],
  },
  {
    icon: FlaskConical,
    name: "Intensive Follicle Ampoule",
    detail: "Targeted infusion ampoule for the nutrient step.",
    tags: ["Caffeine", "Biotin", "Centella Asiatica"],
  },
  {
    icon: Activity,
    name: "Cooling Scalp Tonic",
    detail: "Finishing tonic after circulation work.",
    tags: ["Panthenol", "Centella Asiatica"],
  },
] as const;

const devices = [
  {
    icon: ScanLine,
    name: "500× HD Scalp Analyzer",
    detail: "HD microscopic imaging with a PC and mobile app for pores, sebum, and erythema.",
    tags: ["500× HD", "PC App", "Mobile App"],
  },
  {
    icon: Wind,
    name: "All-in-One Mist & Infusion Unit",
    detail: "Salon unit for mist delivery and nutrient infusion during the protocol.",
    tags: ["Mist", "Infusion", "Salon Unit"],
  },
] as const;

const actives = [
  "Caffeine",
  "Biotin",
  "Salicylic Acid",
  "Centella Asiatica",
  "Panthenol",
] as const;

const policies = [
  ["Trial MOQ", "From 200 mixed units"],
  ["Distributor quantity", "MOQ 500+ units on the Regional Distributor Pack"],
  [
    "Samples",
    "Paid Sample Kits only. The fee is credited toward the first bulk order.",
  ],
  ["Payment", "T/T, Payoneer, and PayPal"],
  [
    "OEM / Private Label",
    "From 1,000+ units. Package design starts after the deposit.",
  ],
  [
    "Facility",
    "Partnered CGMP & ISO 22716 manufacturing facility in Ulsan, South Korea",
  ],
  ["Origin", "100% Made in Korea"],
  ["Trade terms", "EXW / FOB Korea, with worldwide express shipping"],
] as const;

const faqs = [
  {
    question: "What is the minimum order quantity?",
    answer:
      "Trial orders start at 200 mixed units. The Regional Distributor Pack begins at an MOQ of 500+ units.",
  },
  {
    question: "How do sample kits work?",
    answer:
      "Korea Premium Scalp Lab supplies paid sample kits only. The sample fee is credited toward the first bulk order.",
  },
  {
    question: "Which payment terms do you accept?",
    answer: "Accepted payment terms are T/T, Payoneer, and PayPal.",
  },
  {
    question: "When is OEM or private label available?",
    answer:
      "OEM and private label programs start at 1,000+ units. Package design starts after the deposit.",
  },
  {
    question: "Where are the products manufactured?",
    answer:
      "Products are 100% made in Korea at a partnered CGMP and ISO 22716 manufacturing facility in Ulsan, South Korea. The Global B2B and R&D Division operates from Seoul and Ulsan.",
  },
  {
    question: "How are orders shipped?",
    answer:
      "Worldwide express shipping is available. Commercial terms are EXW or FOB Korea.",
  },
  {
    question: "What is included in the turn-key packages?",
    answer:
      "The Salon Starter Kit includes 1× 500× diagnostic device, 50 sets of scalp care, and an English consultation guide. The Pro Head Spa Clinic Pack includes 2× 500× devices, an all-in-one scalp care machine, 200 sets of consumables, and a clinical manual. The Regional Distributor Pack includes demo devices, an MOQ of 500+ units, and OEM or private label customization. Wholesale prices are issued on request.",
  },
  {
    question: "What does the 4-step clinical scalp protocol include?",
    answer:
      "Step 1 is 500× microscopic diagnosis, visualizing pores, sebum, and scalp erythema. Step 2 is deep scaling and detox through botanical exfoliation and follicle clearing. Step 3 is circulation and meridian therapy for scalp blood-flow stimulation. Step 4 is targeted nutrient infusion with chemical-free anti-hair loss ampoules and tonics.",
  },
] as const;

const businessTypes = [
  "Hair Salon / Scalp Clinic",
  "Distributor / Wholesaler",
  "E-commerce / Retail",
  "Academy",
] as const;

const categories = [
  "B2B Catalog & Price List",
  "Paid Sample Kit",
  "Clinical Scalp Cosmetics",
  "Diagnostic & Spa Devices",
  "Salon Starter Kit",
  "Pro Head Spa Clinic Pack",
  "Regional Distributor Pack",
  "OEM / Private Label",
] as const;

const quantities = [
  "Sample kit only",
  "200–499 mixed units",
  "500–999 units",
  "1,000+ units",
] as const;

type InquiryForm = {
  name: string;
  company: string;
  country: string;
  whatsapp: string;
  email: string;
  businessType: string;
  category: string;
  quantity: string;
};

const emptyForm: InquiryForm = {
  name: "",
  company: "",
  country: "",
  whatsapp: "",
  email: "",
  businessType: "",
  category: "",
  quantity: "",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  name: "Korea Premium Scalp Lab B2B Policy & FAQ",
  url: "https://kscalplab.com/#policy",
  publisher: {
    "@type": "Organization",
    name: "Korea Premium Scalp Lab",
    url: "https://kscalplab.com",
    description:
      "Global B2B & R&D Division, Seoul & Ulsan, Republic of Korea. Clinical scalp cosmetics, 500× diagnostic devices, and turn-key Korean Head Spa systems.",
  },
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

function buildWhatsappNote(form: InquiryForm) {
  return [
    "Korea Premium Scalp Lab — wholesale price list request",
    "",
    `Full name & title: ${form.name}`,
    `Company / salon: ${form.company}`,
    `Country: ${form.country}`,
    `WhatsApp: ${form.whatsapp}`,
    `Business email: ${form.email}`,
    `Business type: ${form.businessType}`,
    `Interested category: ${form.category}`,
    `Estimated initial quantity: ${form.quantity}`,
    "",
    "Please dispatch the B2B catalog and wholesale price list.",
  ].join("\n");
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState<InquiryForm>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function goToInquiry(category?: string) {
    setMenuOpen(false);
    if (category) {
      setSubmitted(false);
      setCopied(false);
      setForm((current) => ({ ...current, category }));
    }
    requestAnimationFrame(() => {
      document.getElementById("inquiry")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function updateField(field: keyof InquiryForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = form.whatsapp.replace(/\D/g, "");
    if (digits.length < 8) {
      setFormError("Enter a WhatsApp number with country code, including at least 8 digits.");
      return;
    }
    setFormError("");
    setCopied(false);
    setSubmitted(true);
    requestAnimationFrame(() => {
      document.getElementById("inquiry")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  async function copyNote() {
    try {
      await navigator.clipboard.writeText(buildWhatsappNote(form));
      setCopied(true);
    } catch {
      setCopied(false);
      setFormError("Copy was blocked by the browser. Select the note and copy it manually.");
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-50 border-b border-forest/10 bg-ivory/95 backdrop-blur-md">
        <div className="h-0.5 bg-gold" />
        <div className="mx-auto flex w-full max-w-7xl items-center gap-6 px-5 py-3 sm:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center border border-gold bg-forest font-serif text-lg text-ivory">
              K
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[13px] leading-[1.15] tracking-[0.16em] text-forest whitespace-nowrap">
                KOREA PREMIUM
                <br />
                SCALP LAB
              </span>
              <span className="mt-1 block text-[9px] tracking-[0.14em] text-muted uppercase whitespace-nowrap">
                K-SCALP LAB | R&D & Global B2B
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="ml-auto hidden shrink-0 items-center gap-4 xl:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] whitespace-nowrap text-forest/80 transition hover:text-forest"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => goToInquiry("B2B Catalog & Price List")}
              className="inline-flex shrink-0 items-center gap-2 bg-forest px-4 py-2.5 text-[13px] whitespace-nowrap text-ivory shadow-[inset_0_-2px_0_#C5A059] transition hover:bg-forest-deep"
            >
              Request Wholesale Price List
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </nav>

          <button
            type="button"
            className="ml-auto inline-flex h-11 w-11 items-center justify-center border border-forest/15 xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="border-t border-forest/10 px-5 py-2.5 xl:hidden sm:px-8">
          <button
            type="button"
            onClick={() => goToInquiry("B2B Catalog & Price List")}
            className="flex w-full items-center justify-center gap-2 bg-forest px-4 py-2.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
          >
            Request Wholesale Price List
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-forest/10 bg-ivory px-5 py-3 xl:hidden sm:px-8"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-forest/10">
                  <a
                    href={link.href}
                    className="block py-3 text-sm"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,160,89,0.16),transparent_46%)]" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-24">
            <div>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-muted uppercase">
                <span className="h-px w-8 bg-gold" aria-hidden />
                Seoul & Ulsan · Global B2B
              </p>
              <h1 className="mt-5 max-w-3xl font-serif text-[2.35rem] leading-[1.08] text-balance text-forest sm:text-5xl lg:text-[3.35rem]">
                Korea&apos;s Clinical Head Spa & Scalp Care System
                <span className="mt-2 block text-[0.78em] text-forest/80">
                  — Direct From R&D to Your Market
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/75 sm:text-lg">
                Partner with Korea Premium Scalp Lab for CGMP-certified functional scalp
                cosmetics, 500× microscopic diagnostic devices, and complete salon
                turn-key packages. Flexible trial MOQ from 200 units.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => goToInquiry("B2B Catalog & Price List")}
                  className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059] transition hover:bg-forest-deep"
                >
                  Get B2B Catalog & Price List
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => goToInquiry("Paid Sample Kit")}
                  className="inline-flex items-center justify-center gap-2 border border-forest/15 bg-white px-5 py-3.5 text-sm text-forest transition hover:border-gold"
                >
                  Order Paid Sample Kit
                </button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <li
                    key={badge}
                    className="border border-gold/70 bg-white px-3 py-1.5 text-[11px] tracking-[0.08em] text-forest uppercase"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
            <AnalyzerPanel />
          </div>
        </section>

        <section id="why" className="scroll-mt-28 bg-forest text-ivory">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              tone="light"
              eyebrow="01 — Why K-Head Spa"
              title="A scalp menu with a higher ticket and a short reorder cycle."
              lede="Three operating reasons salons, clinics, and distributors add a Korean clinical head spa."
            />
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {metrics.map((metric) => (
                <li key={metric.figure} className="border border-white/10 bg-white px-6 py-8 text-forest">
                  <p className="font-serif text-5xl leading-none text-forest">{metric.figure}</p>
                  <span className="mt-4 block h-px w-10 bg-gold" aria-hidden />
                  <p className="mt-4 text-sm leading-relaxed text-forest/80">{metric.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="protocol" className="scroll-mt-28">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              eyebrow="02 — 4-Step Protocol"
              title="4-Step Clinical Scalp Protocol"
              lede="One in-salon sequence, from the microscopic image to the ampoule. Staff can repeat it. Guests can see it."
            />
            <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="flex flex-col border border-forest/10 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-gold">0{index + 1}</span>
                    <step.icon className="h-5 w-5 text-forest" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl leading-tight text-forest">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="packages" className="scroll-mt-28 border-y border-forest/10 bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              eyebrow="03 — Turn-Key Packages"
              title="Turn-Key B2B Packages"
              lede="Three entry points. Wholesale pricing is issued with the catalog, on request."
            />
            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {packages.map((pack) => (
                <li
                  key={pack.name}
                  className={
                    pack.popular
                      ? "flex flex-col border border-gold bg-forest p-7 text-ivory"
                      : "flex flex-col border border-forest/10 bg-ivory p-7 text-forest"
                  }
                >
                  {pack.popular ? (
                    <p className="text-[11px] tracking-[0.2em] text-gold uppercase">Most Popular</p>
                  ) : (
                    <p className="text-[11px] tracking-[0.2em] text-muted uppercase">Turn-key</p>
                  )}
                  <h3 className="mt-3 font-serif text-3xl leading-tight">{pack.name}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${pack.popular ? "text-ivory/75" : "text-muted"}`}>
                    {pack.summary}
                  </p>
                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {pack.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => goToInquiry(pack.category)}
                    className={
                      pack.popular
                        ? "mt-8 inline-flex items-center justify-center gap-2 bg-gold px-4 py-3 text-sm text-forest transition hover:bg-[#d4b56e]"
                        : "mt-8 inline-flex items-center justify-center gap-2 bg-forest px-4 py-3 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059] transition hover:bg-forest-deep"
                    }
                  >
                    Request Quote
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="lineup" className="scroll-mt-28">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              eyebrow="04 — Lineup"
              title="Product & Device Lineup"
              lede="Clinical scalp cosmetics for the protocol, and the diagnostic and spa devices that run it."
            />

            <div className="mt-12">
              <div className="flex flex-col gap-4 border-b border-forest/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="font-serif text-2xl text-forest">Clinical Scalp Cosmetics</h3>
                <ul className="flex flex-wrap gap-2">
                  {actives.map((active) => (
                    <li key={active} className="border border-gold/60 px-2.5 py-1 text-[11px] tracking-wide text-forest">
                      {active}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {cosmetics.map((product) => (
                  <ProductCard key={product.name} {...product} />
                ))}
              </ul>
            </div>

            <div className="mt-14">
              <div className="border-b border-forest/10 pb-5">
                <h3 className="font-serif text-2xl text-forest">Diagnostic & Spa Devices</h3>
              </div>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {devices.map((device) => (
                  <ProductCard key={device.name} {...device} />
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="policy" className="scroll-mt-28 border-t border-forest/10 bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              eyebrow="05 — Standards & Policy"
              title="R&D, manufacturing, and B2B terms."
              lede="Production is partnered with a CGMP and ISO 22716 facility in Ulsan. Commercial terms are stated before the first quote."
            />

            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <div className="border border-forest/10 bg-forest p-7 text-ivory sm:p-8">
                <Factory className="h-6 w-6 text-gold" aria-hidden />
                <h3 className="mt-5 font-serif text-3xl leading-tight">
                  Partnered facility, Ulsan, South Korea
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                  Korea Premium Scalp Lab is the Global B2B and R&D Division, with desks in
                  Seoul and Ulsan, Republic of Korea. Functional scalp cosmetics are 100% made
                  in Korea at a partnered manufacturing facility operating under CGMP and ISO
                  22716.
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-sm">
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-gold uppercase">CGMP</dt>
                    <dd className="mt-1">Partnered facility</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-gold uppercase">ISO 22716</dt>
                    <dd className="mt-1">Partnered facility</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-gold uppercase">Origin</dt>
                    <dd className="mt-1">Republic of Korea</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-gold uppercase">Desks</dt>
                    <dd className="mt-1">Seoul & Ulsan</dd>
                  </div>
                </dl>
              </div>

              <div className="border border-forest/10">
                <div className="border-b border-forest/10 px-6 py-4">
                  <h3 className="font-serif text-2xl">B2B Policy</h3>
                </div>
                <dl>
                  {policies.map(([term, detail]) => (
                    <div
                      key={term}
                      className="grid gap-1 border-b border-forest/10 px-6 py-4 last:border-b-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
                    >
                      <dt className="text-sm font-medium text-forest">{term}</dt>
                      <dd className="text-sm leading-relaxed text-muted">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-3xl text-forest">B2B Policy & FAQ</h3>
              <div className="mt-6 border-t border-forest/15">
                {faqs.map((item, index) => {
                  const open = openFaq === index;
                  return (
                    <div key={item.question} className="border-b border-forest/15">
                      <button
                        type="button"
                        className="flex w-full items-start justify-between gap-6 py-5 text-left"
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? null : index)}
                      >
                        <span className="text-base font-medium text-forest">{item.question}</span>
                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 transition ${open ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-3xl pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="inquiry" className="scroll-mt-28">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              eyebrow="06 — Buyer Verification"
              title="Wholesale inquiry"
              lede="Tell us who is buying and what you need. Submit, then message the same note on WhatsApp for immediate price list dispatch."
            />

            <div className="mt-10 border border-forest/10 bg-white p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div role="status" className="mx-auto max-w-2xl">
                  <MessageCircle className="h-7 w-7 text-gold" aria-hidden />
                  <h3 className="mt-4 font-serif text-3xl text-forest">Inquiry confirmed.</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Message Korea Premium Scalp Lab on WhatsApp and send the note below for
                    immediate price list dispatch. Include your company name, country, and
                    estimated quantity so the wholesale desk can match the catalog.
                  </p>
                  <pre className="mt-6 overflow-x-auto border border-forest/10 bg-ivory p-4 text-left font-sans text-sm leading-relaxed whitespace-pre-wrap text-forest">
                    {buildWhatsappNote(form)}
                  </pre>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={copyNote}
                      className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
                    >
                      {copied ? "Copied" : "Copy note for WhatsApp"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setCopied(false);
                      }}
                      className="inline-flex items-center justify-center border border-forest/15 px-5 py-3 text-sm"
                    >
                      Edit inquiry
                    </button>
                  </div>
                  {formError ? (
                    <p role="alert" className="mt-4 text-sm text-forest">
                      {formError}
                    </p>
                  ) : null}
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate={false} className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name & Title" htmlFor="name">
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      placeholder="Mina Cho, Purchasing Manager"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Company / Salon Name" htmlFor="company">
                    <input
                      id="company"
                      name="organization"
                      autoComplete="organization"
                      required
                      minLength={2}
                      value={form.company}
                      onChange={(event) => updateField("company", event.target.value)}
                      placeholder="Atelier North Salon"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Country" htmlFor="country">
                    <input
                      id="country"
                      name="country"
                      autoComplete="country-name"
                      required
                      minLength={2}
                      value={form.country}
                      onChange={(event) => updateField("country", event.target.value)}
                      placeholder="United States"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="WhatsApp Number (with country code)" htmlFor="whatsapp">
                    <input
                      id="whatsapp"
                      name="tel"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      pattern="^\+?[0-9][0-9\s().-]{7,}$"
                      title="Include the country code, for example +1 202 555 0100"
                      value={form.whatsapp}
                      onChange={(event) => updateField("whatsapp", event.target.value)}
                      placeholder="+1 202 555 0100"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Business Email" htmlFor="email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      placeholder="buyer@salon.com"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Business Type" htmlFor="businessType">
                    <select
                      id="businessType"
                      name="businessType"
                      required
                      value={form.businessType}
                      onChange={(event) => updateField("businessType", event.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a business type
                      </option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Interested Category" htmlFor="category">
                    <select
                      id="category"
                      name="category"
                      required
                      value={form.category}
                      onChange={(event) => updateField("category", event.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Estimated Initial Quantity" htmlFor="quantity">
                    <select
                      id="quantity"
                      name="quantity"
                      required
                      value={form.quantity}
                      onChange={(event) => updateField("quantity", event.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a quantity
                      </option>
                      {quantities.map((quantity) => (
                        <option key={quantity} value={quantity}>
                          {quantity}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {formError ? (
                    <p role="alert" className="text-sm text-forest sm:col-span-2">
                      {formError}
                    </p>
                  ) : null}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 bg-forest px-5 py-3.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059] transition hover:bg-forest-deep sm:w-auto"
                    >
                      Submit for WhatsApp dispatch
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                    <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted">
                      Submission prepares your inquiry on this page. Price list dispatch
                      happens when you message the note on WhatsApp.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-ivory">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-serif text-2xl tracking-wide">KOREA PREMIUM SCALP LAB</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/80">
                Korea Premium Scalp Lab — Global B2B & R&D Division, Seoul & Ulsan, Republic of Korea
              </p>
            </div>
            <a
              href="#inquiry"
              className="inline-flex w-fit items-center gap-2 border border-gold px-4 py-2.5 text-sm text-gold"
            >
              Request Wholesale Price List
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
          <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
            <p>Export terms: EXW / FOB Korea. Worldwide express shipping on confirmed orders.</p>
            <p>kscalplab.com</p>
          </div>
        </div>
      </footer>
    </>
  );
}

function AnalyzerPanel() {
  return (
    <div aria-hidden className="relative">
      <div className="absolute -inset-8 -z-10 bg-[radial-gradient(circle,rgba(197,160,89,0.18),transparent_68%)]" />
      <div className="border border-forest/10 bg-white p-4 shadow-[0_30px_70px_-40px_rgba(15,46,38,0.7)] sm:p-5">
        <div className="flex items-center justify-between border border-forest/10 bg-ivory px-4 py-3">
          <p className="text-[11px] tracking-[0.18em] text-forest uppercase">KPS-500 · Analyzer</p>
          <p className="font-serif text-lg text-gold">500×</p>
        </div>
        <div className="relative mt-4 grid aspect-square place-items-center overflow-hidden bg-forest">
          <div className="absolute h-[78%] w-[78%] rounded-full border border-gold/40" />
          <div className="absolute h-[58%] w-[58%] rounded-full border border-ivory/25" />
          <div className="absolute h-[36%] w-[36%] rounded-full border border-gold/70" />
          <span className="absolute top-[30%] left-[38%] h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="absolute top-[46%] left-[58%] h-2 w-2 rounded-full bg-ivory/80" />
          <span className="absolute top-[60%] left-[42%] h-1.5 w-1.5 rounded-full bg-gold/80" />
          <span className="absolute top-[40%] left-[48%] h-1 w-1 rounded-full bg-ivory" />
          <p className="relative font-serif text-sm tracking-[0.28em] text-ivory/70 uppercase">Follicle field</p>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            ["Pores", "Mapped"],
            ["Sebum", "Elevated"],
            ["Erythema", "Visible"],
          ].map(([label, value]) => (
            <div key={label} className="border border-forest/10 px-2 py-3">
              <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">{label}</dt>
              <dd className="mt-1 text-sm text-forest">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-center text-[11px] tracking-[0.14em] text-muted uppercase">
          Illustrative session frame
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  lede,
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div className="max-w-2xl">
      <p
        className={`flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase ${light ? "text-gold" : "text-muted"}`}
      >
        <span className="h-px w-8 bg-gold" aria-hidden />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-[2.7rem] ${light ? "text-ivory" : "text-forest"}`}
      >
        {title}
      </h2>
      {lede ? (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/75" : "text-muted"}`}>{lede}</p>
      ) : null}
    </div>
  );
}

function ProductCard({
  icon: Icon,
  name,
  detail,
  tags,
}: {
  icon: typeof Droplets;
  name: string;
  detail: string;
  tags: readonly string[];
}) {
  return (
    <li className="flex flex-col border border-forest/10 bg-white p-6">
      <Icon className="h-5 w-5 text-forest" aria-hidden />
      <h4 className="mt-4 font-serif text-2xl text-forest">{name}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted">{detail}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="bg-ivory px-2.5 py-1 text-[11px] tracking-wide text-forest">
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-[11px] tracking-[0.16em] text-muted uppercase">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full border border-forest/15 bg-ivory px-3 py-3 text-sm text-forest outline-none transition focus:border-gold";
