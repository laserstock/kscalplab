"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/";

const links = [
  { href: "#why", label: "Why K-Head Spa" },
  { href: "#protocol", label: "4-Step Protocol" },
  { href: "#packages", label: "Turn-Key Packages" },
  { href: "#lineup", label: "Lineup" },
  { href: "#policy", label: "R&D & B2B Terms" },
] as const;

const badges = [
  "100% Made in Korea",
  "CGMP & ISO 22716 Facility",
  "OEM / Private Label Ready",
  "Worldwide Express Shipping",
] as const;

const certs = ["CGMP", "ISO 22716", "100% Made in Korea", "COA & MSDS Ready"] as const;

const metrics = [
  { figure: "80%+", text: "of hair loss begins with scalp inflammation" },
  { figure: "3×", text: "Higher Salon Ticket Price vs. standard wash" },
  { figure: "4–8", text: "Week High Reorder Cycle" },
] as const;

function pexels(id: string, width: number) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

const steps = [
  {
    title: "500× Microscopic Diagnosis",
    detail: "Visualizing pores, sebum, and scalp erythema",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80",
    alt: "High-magnification microscopy field representing a 500× follicle and sebum scan",
  },
  {
    title: "Deep Scaling & Detox",
    detail: "Botanical exfoliation & follicle clearing",
    image: pexels("5042607", 1200),
    alt: "Korean clinician in a treatment room performing a precise scalp treatment on a resting guest",
  },
  {
    title: "Circulation & Meridian Therapy",
    detail: "Scalp blood-flow stimulation",
    image: pexels("7440135", 1200),
    alt: "Korean woman receiving a calming salon treatment",
  },
  {
    title: "Targeted Nutrient Infusion",
    detail: "Chemical-free anti-hair loss ampoules & tonics",
    image: pexels("3762879", 1200),
    alt: "A dropper releasing a clear ampoule serum",
  },
] as const;

const packages = [
  {
    name: "Salon Starter Kit",
    summary: "A complete first chair for a single treatment room.",
    items: ["1× 500× Diagnostic Device", "50 Sets Scalp Care", "English Consultation Guide"],
    popular: false,
  },
  {
    name: "Pro Head Spa Clinic Pack",
    summary: "The working clinic setup for a full head spa menu.",
    items: ["2× 500× Devices", "All-in-One Scalp Care Machine", "200 Sets Consumables", "Clinical Manual"],
    popular: true,
  },
  {
    name: "Regional Distributor Pack",
    summary: "Demo devices, volume supply, and private-label customization.",
    items: ["Demo Devices", "MOQ 500+ Units", "OEM / Private Label Customization"],
    popular: false,
  },
] as const;

type LineGroup = "cosmetics" | "devices";

const products: {
  group: LineGroup;
  name: string;
  detail: string;
  tags: readonly string[];
  image: string;
  alt: string;
}[] = [
  {
    group: "cosmetics",
    name: "Anti-Hair Loss Shampoo",
    detail: "Daily functional cleanse between in-salon visits.",
    tags: ["Caffeine", "Biotin", "Panthenol"],
    image: pexels("6621462", 1000),
    alt: "Unbranded amber pump, spray, and dropper bottles arranged on marble",
  },
  {
    group: "cosmetics",
    name: "Exfoliating Scaler",
    detail: "Botanical scaling step for follicle clearing.",
    tags: ["Salicylic Acid", "Centella Asiatica"],
    image: pexels("4041392", 1000),
    alt: "Unbranded dropper bottle on a wooden dish with rose petals",
  },
  {
    group: "cosmetics",
    name: "Intensive Follicle Ampoule",
    detail: "Targeted infusion ampoule for the nutrient step.",
    tags: ["Caffeine", "Biotin", "Centella Asiatica"],
    image: pexels("3762879", 1000),
    alt: "Hands holding a glass dropper as serum falls",
  },
  {
    group: "cosmetics",
    name: "Cooling Scalp Tonic",
    detail: "Finishing tonic after circulation work.",
    tags: ["Panthenol", "Centella Asiatica"],
    image: pexels("8533099", 1000),
    alt: "Korean researcher in a white coat inspecting sealed laboratory vials",
  },
  {
    group: "devices",
    name: "500× HD Scalp Analyzer",
    detail: "HD microscopic imaging with a PC and mobile app for pores, sebum, and erythema.",
    tags: ["500× HD", "PC App", "Mobile App"],
    image: pexels("8279723", 1200),
    alt: "Korean researcher in a white coat examining a sample through a laboratory microscope",
  },
  {
    group: "devices",
    name: "All-in-One Mist & Infusion Unit",
    detail: "Salon unit for mist delivery and nutrient infusion during the protocol.",
    tags: ["Mist", "Infusion", "Salon Unit"],
    image: pexels("8532836", 1200),
    alt: "Korean researcher in protective lab wear preparing a formulation at the bench",
  },
];

const actives = ["Caffeine", "Biotin", "Salicylic Acid", "Centella Asiatica", "Panthenol"] as const;

const policies = [
  ["Trial MOQ", "200 mixed units for first-time international salons"],
  ["Distributor quantity", "MOQ 500+ units on the Regional Distributor Pack"],
  ["Samples", "USD 100 Discovery Sample Kit by DHL or FedEx. The fee is credited in full toward the first bulk order."],
  ["Payment", "Bank T/T wire, Payoneer USD/EUR, PayPal for samples, and Western Union"],
  ["OEM / Private Label", "From 1,000+ units. Package design starts after the deposit."],
  ["Export documents", "Commercial Invoice, Packing List, COA, MSDS, and a full English ingredient list"],
  ["Facility", "Partnered CGMP & ISO 22716 manufacturing facility in Ulsan, South Korea"],
  ["Origin", "100% Made in Korea"],
  ["Trade terms", "EXW / FOB Korea, with worldwide express shipping"],
] as const;

const faqs = [
  {
    question: "What is the minimum order quantity (MOQ) for first-time international salons?",
    answer: "First-time international salons start at 200 mixed units.",
  },
  {
    question: "How does the Paid Sample Kit work, and is it refundable?",
    answer:
      "The Paid Discovery Sample Kit is USD 100 and ships express by DHL or FedEx. The USD 100 is credited in full toward the first bulk order.",
  },
  {
    question: "Can we customize packaging with our own salon/brand logo (OEM / Private Label)?",
    answer:
      "OEM and private label, including your salon or brand logo, are available from 1,000+ units. Package design starts after the deposit.",
  },
  {
    question: "What export & customs documents do you provide?",
    answer:
      "Confirmed orders include a Commercial Invoice, Packing List, COA, MSDS, and a full English ingredient list.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "Bank T/T wire, Payoneer in USD or EUR, PayPal for sample payments, and Western Union.",
  },
] as const;

const payments = [
  "Bank T/T Wire",
  "Payoneer USD/EUR",
  "PayPal Card for Samples",
  "Western Union",
] as const;

type Intent = "catalog" | "sample" | "package";

const intents: { id: Intent; label: string }[] = [
  { id: "catalog", label: "Download Wholesale Price List & Catalog (USD)" },
  { id: "sample", label: "Order Paid Discovery Sample Kit ($100 Express DHL - Credited to 1st Bulk Order)" },
  { id: "package", label: "Request Turn-Key Package / OEM Quote" },
];

const businessTypes = [
  "Hair Salon / Head Spa",
  "Scalp / Trichology Clinic",
  "Beauty Distributor / Importer",
  "Other",
] as const;

const volumes = [
  "Sample Kit First",
  "Trial MOQ 200-499 pcs",
  "Wholesale 500-999 pcs",
  "OEM/Private Label 1,000+ pcs",
] as const;

const packageNames = ["Salon Starter Kit", "Pro Head Spa Clinic Pack", "Regional Distributor Pack"] as const;

type LineFilter = "all" | LineGroup;

type QuoteForm = {
  name: string;
  company: string;
  country: string;
  city: string;
  businessType: string;
  contact: string;
  volume: string;
  packageName: string;
};

const emptyForm: QuoteForm = {
  name: "",
  company: "",
  country: "",
  city: "",
  businessType: "",
  contact: "",
  volume: "",
  packageName: "",
};

function volumeForPackage(name: string) {
  if (name === "Salon Starter Kit") return "Trial MOQ 200-499 pcs";
  if (name === "Pro Head Spa Clinic Pack") return "Wholesale 500-999 pcs";
  if (name === "Regional Distributor Pack") return "OEM/Private Label 1,000+ pcs";
  return "";
}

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
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lineFilter, setLineFilter] = useState<LineFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [intent, setIntent] = useState<Intent>("catalog");
  const [form, setForm] = useState<QuoteForm>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  function openModal(nextIntent: Intent, packageName = "") {
    setMenuOpen(false);
    setSubmitted(false);
    setFormError("");
    setIntent(nextIntent);
    setForm((current) => ({
      ...current,
      packageName: packageName || (nextIntent === "package" ? current.packageName : ""),
      volume:
        nextIntent === "sample"
          ? "Sample Kit First"
          : packageName
            ? volumeForPackage(packageName)
            : current.volume,
    }));
    setModalOpen(true);
  }

  function chooseIntent(next: Intent) {
    setIntent(next);
    setForm((current) => ({
      ...current,
      volume: next === "sample" && !current.volume ? "Sample Kit First" : current.volume,
    }));
  }

  function updateField(field: keyof QuoteForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const contact = form.contact.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const phoneOk = contact.replace(/\D/g, "").length >= 8;
    if (!emailOk && !phoneOk) {
      setFormError("Enter a WhatsApp number with country code, or a business email.");
      return;
    }
    if (intent === "package" && !form.packageName) {
      setFormError("Choose the turn-key package you want quoted.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  }

  const visibleProducts = products.filter((item) => lineFilter === "all" || item.group === lineFilter);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/95 backdrop-blur-md">
        <div className="h-0.5 bg-gold" />
        <div className="mx-auto flex w-full max-w-7xl items-center gap-6 px-5 py-3 sm:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center border border-gold bg-forest font-serif text-lg text-ivory">
              K
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[13px] leading-[1.15] tracking-[0.16em] whitespace-nowrap text-forest">
                KOREA PREMIUM
                <br />
                SCALP LAB
              </span>
              <span className="mt-1 block text-[9px] tracking-[0.14em] whitespace-nowrap text-muted uppercase">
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
              onClick={() => openModal("catalog")}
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

        <div className="border-t border-forest/10 px-5 py-2.5 sm:px-8 xl:hidden">
          <button
            type="button"
            onClick={() => openModal("catalog")}
            className="flex w-full items-center justify-center gap-2 bg-forest px-4 py-2.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
          >
            Request Wholesale Price List
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        {menuOpen ? (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-forest/10 bg-ivory px-5 py-3 sm:px-8 xl:hidden">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-forest/10">
                  <a href={link.href} className="block py-3 text-sm" onClick={() => setMenuOpen(false)}>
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
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-24">
            <div>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-muted uppercase">
                <span className="h-px w-8 bg-gold" aria-hidden />
                Seoul & Ulsan · Global B2B
              </p>
              <h1 className="mt-5 max-w-3xl font-serif text-[2.35rem] leading-[1.08] text-balance text-forest sm:text-5xl lg:text-[3.35rem]">
                Korea&apos;s Clinical Head Spa & Scalp Care System
                <span className="mt-2 block text-[0.78em] text-forest/80">— Direct From R&D to Your Market</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/75 sm:text-lg">
                Partner with Korea Premium Scalp Lab for CGMP-certified functional scalp cosmetics, 500× microscopic
                diagnostic devices, and complete salon turn-key packages. Flexible trial MOQ from 200 units.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openModal("catalog")}
                  className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059] transition hover:bg-forest-deep"
                >
                  Get B2B Catalog & Price List
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => openModal("sample")}
                  className="inline-flex items-center justify-center gap-2 border border-forest/15 bg-white px-5 py-3.5 text-sm text-forest transition hover:border-gold"
                >
                  Order Paid Sample Kit
                </button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <li key={badge} className="border border-gold/70 bg-white px-3 py-1.5 text-[11px] tracking-[0.08em] text-forest uppercase">
                    {badge}
                  </li>
                ))}
              </ul>
            </div>

            <div className="group relative">
              <div className="absolute -inset-8 -z-10 bg-[radial-gradient(circle,rgba(197,160,89,0.2),transparent_68%)]" />
              <figure className="relative aspect-[4/5] overflow-hidden border border-forest/10 bg-forest shadow-[0_30px_70px_-40px_rgba(19,38,28,0.75)] sm:aspect-[5/6]">
                <Image
                  src={pexels("3993449", 1600)}
                  alt="Guest reclined in a salon basin during a foaming clinical head spa wash"
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-forest/25" />
                <figcaption className="absolute right-4 bottom-4 left-4 border border-white/30 bg-white/15 p-4 text-ivory shadow-lg backdrop-blur-md">
                  <p className="text-[10px] tracking-[0.22em] text-gold uppercase">Live scan</p>
                  <p className="mt-1 font-serif text-xl leading-snug sm:text-2xl">
                    KPS-500x Live Scalp Scan: Follicle & Sebum Analysis
                  </p>
                </figcaption>
              </figure>
            </div>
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
                  <p className="font-serif text-5xl leading-none">{metric.figure}</p>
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
                <li key={step.title} className="group flex flex-col overflow-hidden border border-forest/10 bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-serif text-3xl text-gold">0{index + 1}</span>
                    <h3 className="mt-3 font-serif text-2xl leading-tight text-forest">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                  </div>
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
              lede="Three entry points. Wholesale pricing is issued in USD with the catalog, on request."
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
                  <p className={`text-[11px] tracking-[0.2em] uppercase ${pack.popular ? "text-gold" : "text-muted"}`}>
                    {pack.popular ? "Most Popular" : "Turn-key"}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight">{pack.name}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${pack.popular ? "text-ivory/75" : "text-muted"}`}>{pack.summary}</p>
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
                    onClick={() => openModal("package", pack.name)}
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
              lede="Clinical scalp cosmetics for the protocol, and the diagnostic and spa hardware that runs it."
            />
            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div role="tablist" aria-label="Lineup categories" className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", "All Lineup"],
                    ["cosmetics", "Clinical Cosmetics"],
                    ["devices", "500x Diagnostic & Spa Hardware"],
                  ] as const
                ).map(([id, label]) => {
                  const selected = lineFilter === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setLineFilter(id)}
                      className={
                        selected
                          ? "bg-forest px-4 py-2 text-sm text-ivory"
                          : "border border-forest/15 bg-white px-4 py-2 text-sm text-forest hover:border-gold"
                      }
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <ul className="flex flex-wrap gap-2">
                {actives.map((active) => (
                  <li key={active} className="border border-gold/60 px-2.5 py-1 text-[11px] tracking-wide text-forest">
                    {active}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <li key={product.name} className="group flex flex-col overflow-hidden border border-forest/10 bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10px] tracking-[0.18em] text-muted uppercase">
                      {product.group === "cosmetics" ? "Clinical Scalp Cosmetics" : "Diagnostic & Spa Devices"}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-forest">{product.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{product.detail}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <li key={tag} className="bg-ivory px-2.5 py-1 text-[11px] tracking-wide text-forest">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="policy" className="scroll-mt-28 border-t border-forest/10 bg-white">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionHeading
              eyebrow="05 — R&D & B2B Terms"
              title="R&D, manufacturing, and B2B terms."
              lede="Production is partnered with a CGMP and ISO 22716 facility in Ulsan. Commercial terms are stated before the first quote."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <figure className="relative flex min-h-[440px] flex-col overflow-hidden bg-forest text-ivory">
                <Image
                  src={pexels("8851363", 1600)}
                  alt="Korean researcher in a white coat and safety glasses inside a bright laboratory"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[center_22%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/45 to-transparent" />
                <figcaption className="relative z-10 mt-auto p-7 sm:p-8">
                  <h3 className="font-serif text-3xl leading-tight">Partnered facility, Ulsan, South Korea</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/85">
                    Korea Premium Scalp Lab is the Global B2B and R&D Division, with desks in Seoul and Ulsan.
                    Functional scalp cosmetics are 100% made in Korea at a partnered facility operating under CGMP and
                    ISO 22716.
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {certs.map((cert) => (
                      <li key={cert} className="border border-gold/80 bg-forest/50 px-3 py-1.5 text-[11px] tracking-[0.12em] text-ivory uppercase backdrop-blur-sm">
                        {cert}
                      </li>
                    ))}
                  </ul>
                </figcaption>
              </figure>

              <div className="border border-forest/10">
                <div className="border-b border-forest/10 px-6 py-4">
                  <h3 className="font-serif text-2xl">B2B Policy</h3>
                </div>
                <dl>
                  {policies.map(([term, detail]) => (
                    <div key={term} className="grid gap-1 border-b border-forest/10 px-6 py-4 last:border-b-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                      <dt className="text-sm font-medium text-forest">{term}</dt>
                      <dd className="text-sm leading-relaxed text-muted">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-3xl text-forest">Buyer questions</h3>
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
                        <ChevronDown className={`mt-1 h-4 w-4 shrink-0 transition ${open ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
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

        <section className="bg-ivory">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-muted uppercase">Buyer desk</p>
              <h2 className="mt-2 font-serif text-3xl text-forest sm:text-4xl">Request the wholesale price list, a sample kit, or a package quote.</h2>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={() => openModal("catalog")}
                className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
              >
                Get B2B Catalog & Price List
              </button>
              <button
                type="button"
                onClick={() => openModal("sample")}
                className="inline-flex items-center justify-center border border-forest/20 bg-white px-5 py-3.5 text-sm"
              >
                Order Paid Sample Kit
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-forest pb-24 text-ivory xl:pb-12">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-serif text-2xl tracking-wide">KOREA PREMIUM SCALP LAB</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/80">
                Korea Premium Scalp Lab — Global B2B & R&D Division, Seoul & Ulsan, Republic of Korea
              </p>
            </div>
            <button
              type="button"
              onClick={() => openModal("catalog")}
              className="inline-flex w-fit items-center gap-2 border border-gold px-4 py-2.5 text-sm text-gold"
            >
              Request Wholesale Price List
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
          <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
            <p>Export terms: EXW / FOB Korea. Worldwide express shipping on confirmed orders.</p>
            <p>kscalplab.com</p>
          </div>
        </div>
      </footer>

      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#1F6B4A] px-4 py-3 text-sm text-ivory shadow-lg"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp Direct Chat
        </a>
        <button
          type="button"
          onClick={() => openModal("catalog")}
          className="inline-flex items-center gap-2 bg-forest px-4 py-3 text-sm text-ivory shadow-lg shadow-[inset_0_-2px_0_#C5A059]"
        >
          Get Price List / Sample
        </button>
      </div>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-forest/70 p-0 sm:items-center sm:p-6">
          <button type="button" aria-label="Close inquiry" className="absolute inset-0 cursor-default" onClick={() => setModalOpen(false)} />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            tabIndex={-1}
            className="relative max-h-[100dvh] w-full overflow-y-auto bg-ivory shadow-2xl outline-none sm:max-h-[90vh] sm:max-w-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-forest/10 bg-ivory px-5 py-4 sm:px-7">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Buyer verification</p>
                <h2 id="quote-title" className="mt-1 font-serif text-2xl text-forest sm:text-3xl">
                  {submitted ? "Inquiry confirmed." : "Wholesale quote"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center border border-forest/15"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div role="status" className="px-5 py-6 sm:px-7">
                <p className="text-sm leading-relaxed text-muted">
                  Your {intents.find((item) => item.id === intent)?.label} request is confirmed on this page. Message
                  Korea Premium Scalp Lab on WhatsApp for immediate price-list dispatch.
                </p>
                <p className="mt-5 text-[11px] tracking-[0.16em] text-muted uppercase">Accepted B2B payments</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {payments.map((method) => (
                    <li key={method} className="flex items-center gap-2 border border-forest/10 bg-white px-3 py-3 text-sm">
                      <Check className="h-4 w-4 text-gold" aria-hidden />
                      {method}
                    </li>
                  ))}
                </ul>
                <pre className="mt-5 overflow-x-auto border border-forest/10 bg-white p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-forest">
                  {buildNote(form, intent)}
                </pre>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    WhatsApp fast-track
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center border border-forest/15 px-5 py-3 text-sm"
                  >
                    Edit inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4 px-5 py-6 sm:px-7">
                <fieldset className="grid gap-2">
                  <legend className="mb-1 text-[11px] tracking-[0.16em] text-muted uppercase">What do you need?</legend>
                  {intents.map((item) => (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer gap-3 border px-3 py-3 text-sm leading-snug ${
                        intent === item.id ? "border-gold bg-white" : "border-forest/10 bg-white/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="intent"
                        className="mt-1 accent-[#13261C]"
                        checked={intent === item.id}
                        onChange={() => chooseIntent(item.id)}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </fieldset>

                {intent === "package" ? (
                  <Field label="Turn-key package" htmlFor="packageName">
                    <select
                      id="packageName"
                      required
                      value={form.packageName}
                      onChange={(event) => {
                        const name = event.target.value;
                        setForm((current) => ({
                          ...current,
                          packageName: name,
                          volume: volumeForPackage(name) || current.volume,
                        }));
                      }}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a package
                      </option>
                      {packageNames.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </Field>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full Name & Title" htmlFor="name">
                    <input id="name" required minLength={2} autoComplete="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Salon / Clinic / Company Name" htmlFor="company">
                    <input id="company" required minLength={2} autoComplete="organization" value={form.company} onChange={(event) => updateField("company", event.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Country" htmlFor="country">
                    <input id="country" required minLength={2} autoComplete="country-name" value={form.country} onChange={(event) => updateField("country", event.target.value)} className={inputClass} />
                  </Field>
                  <Field label="City" htmlFor="city">
                    <input id="city" required minLength={2} autoComplete="address-level2" value={form.city} onChange={(event) => updateField("city", event.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Business Type" htmlFor="businessType">
                    <select id="businessType" required value={form.businessType} onChange={(event) => updateField("businessType", event.target.value)} className={inputClass}>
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
                  <Field label="WhatsApp Number or Business Email" htmlFor="contact">
                    <input
                      id="contact"
                      required
                      autoComplete="email"
                      placeholder="+1 202 555 0100 or buyer@salon.com"
                      value={form.contact}
                      onChange={(event) => updateField("contact", event.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Estimated Order Volume" htmlFor="volume">
                      <select id="volume" required value={form.volume} onChange={(event) => updateField("volume", event.target.value)} className={inputClass}>
                        <option value="" disabled>
                          Select a volume
                        </option>
                        {volumes.map((volume) => (
                          <option key={volume} value={volume}>
                            {volume}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>

                {formError ? (
                  <p role="alert" className="text-sm text-forest">
                    {formError}
                  </p>
                ) : null}

                <button type="submit" className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3.5 text-sm text-ivory shadow-[inset_0_-2px_0_#C5A059]">
                  Submit inquiry
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

function buildNote(form: QuoteForm, intent: Intent) {
  const intentLabel = intents.find((item) => item.id === intent)?.label ?? intent;
  return [
    "Korea Premium Scalp Lab — wholesale inquiry",
    "",
    `Request: ${intentLabel}`,
    form.packageName ? `Package: ${form.packageName}` : "",
    `Full name & title: ${form.name}`,
    `Company: ${form.company}`,
    `Country & city: ${form.country}, ${form.city}`,
    `Business type: ${form.businessType}`,
    `WhatsApp or email: ${form.contact}`,
    `Estimated volume: ${form.volume}`,
    "",
    "Please dispatch the B2B catalog and wholesale price list.",
  ]
    .filter(Boolean)
    .join("\n");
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
      <p className={`flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase ${light ? "text-gold" : "text-muted"}`}>
        <span className="h-px w-8 bg-gold" aria-hidden />
        {eyebrow}
      </p>
      <h2 className={`mt-4 font-serif text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-[2.7rem] ${light ? "text-ivory" : "text-forest"}`}>
        {title}
      </h2>
      {lede ? <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/75" : "text-muted"}`}>{lede}</p> : null}
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-[11px] tracking-[0.16em] text-muted uppercase">{label}</span>
      {children}
    </label>
  );
}

const inputClass = "w-full border border-forest/15 bg-white px-3 py-3 text-sm text-forest outline-none transition focus:border-gold";
