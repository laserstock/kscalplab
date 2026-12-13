export type Locale = "en" | "kr";
export type Tier = "sample" | "trial" | "volume";

export type CatalogItem = {
  id: string;
  belt: boolean;
  popular?: boolean;
  mark: string;
  en: ItemCopy;
  kr: ItemCopy;
};

export type ItemCopy = {
  name: string;
  spec: string;
  role: string;
  detail: string;
  actives: readonly string[];
};

const certs = ["CGMP", "ISO 22716", "COA & MSDS Ready"] as const;

export const certificates = certs;

const productImages: Record<string, string> = {
  analyzer: "/products/analyzer.png",
  scaler: "/products/scaler.png",
  shampoo: "/products/shampoo.png",
  ampoule: "/products/ampoule.png",
  tonic: "/products/tonic.png",
};

export const kitPieces = [
  "/products/analyzer.png",
  "/products/shampoo.png",
  "/products/ampoule.png",
] as const;

export function isSetShot(id: string) {
  return id === "kit" || id === "pro" || id === "distributor";
}

export function productImage(id: string) {
  return productImages[id] ?? kitPieces[0];
}

export const stepPhotos = [
  "/editorial/scan.jpg",
  "/editorial/scale.jpg",
  "/editorial/spa.jpg",
  "/editorial/infusion.jpg",
] as const;

export const labPhoto = "/editorial/lab.jpg";

export const catalog: readonly CatalogItem[] = [
  {
    id: "analyzer",
    belt: true,
    mark: "500×",
    en: {
      name: "KPS-500× Scalp Analyzer",
      spec: "500x Wireless/USB Diagnostic Camera",
      role: "Before treatment — live follicle and sebum imaging.",
      detail:
        "Handheld 500× camera for pores, sebum, and erythema. Streams to a PC or mobile app so the guest sees the scalp before the protocol begins.",
      actives: ["500× HD optics", "Wireless & USB", "PC app", "Mobile app"],
    },
    kr: {
      name: "KPS-500× 두피 분석기",
      spec: "500배 무선/USB 진단 카메라",
      role: "시술 전 — 모낭과 피지를 실시간으로 촬영합니다.",
      detail:
        "모공, 피지, 홍반을 500배로 보는 핸드헬드 카메라입니다. PC와 모바일 앱으로 전송되어, 프로토콜 전에 게스트가 두피 상태를 확인합니다.",
      actives: ["500× HD 광학", "무선 & USB", "PC 앱", "모바일 앱"],
    },
  },
  {
    id: "scaler",
    belt: true,
    mark: "01",
    en: {
      name: "Exfoliating Scalp Scaler",
      spec: "Step 01 · Salicylic & Botanical Detox · 250ml",
      role: "Step 01 · Deep Scaling & Detox",
      detail: "Botanical exfoliation that clears the follicle before circulation work and infusion.",
      actives: ["Salicylic Acid", "Centella Asiatica"],
    },
    kr: {
      name: "각질 두피 스케일러",
      spec: "1단계 · 살리실산 & 보태니컬 디톡스 · 250ml",
      role: "1단계 · 딥 스케일링 & 디톡스",
      detail: "순환 케어와 앰플 주입 전에 모낭을 정리하는 보태니컬 각질 스케일링입니다.",
      actives: ["Salicylic Acid", "Centella Asiatica"],
    },
  },
  {
    id: "shampoo",
    belt: true,
    mark: "02",
    en: {
      name: "Anti-Hair Loss Shampoo",
      spec: "Step 02 · Caffeine & Biotin Clinical Cleanse · 500ml",
      role: "Step 02 · Clinical cleanse between salon visits",
      detail: "Daily functional cleanse that carries the in-salon protocol into the guest’s home routine.",
      actives: ["Caffeine", "Biotin", "Panthenol"],
    },
    kr: {
      name: "탈모 완화 샴푸",
      spec: "2단계 · 카페인 & 비오틴 클리니컬 클렌저 · 500ml",
      role: "2단계 · 살롱 방문 사이의 클리니컬 세정",
      detail: "살롱 프로토콜을 홈 루틴으로 이어 주는 데일리 기능성 세정입니다.",
      actives: ["Caffeine", "Biotin", "Panthenol"],
    },
  },
  {
    id: "ampoule",
    belt: true,
    mark: "03",
    en: {
      name: "Intensive Follicle Ampoule",
      spec: "Step 03 · Peptide & Panthenol Infusion · 100ml",
      role: "Step 03 · Targeted nutrient infusion",
      detail: "Chemical-free anti-hair loss ampoule used for the nutrient step after scaling.",
      actives: ["Peptides", "Panthenol", "Caffeine", "Biotin"],
    },
    kr: {
      name: "인텐시브 모낭 앰플",
      spec: "3단계 · 펩타이드 & 판테놀 인퓨전 · 100ml",
      role: "3단계 · 타깃 영양 주입",
      detail: "스케일링 이후 영양 단계에 쓰는 무화학 탈모 완화 앰플입니다.",
      actives: ["Peptides", "Panthenol", "Caffeine", "Biotin"],
    },
  },
  {
    id: "tonic",
    belt: true,
    mark: "04",
    en: {
      name: "Cooling Scalp Tonic",
      spec: "Step 04 · Centella Barrier & Circulation Mist · 150ml",
      role: "Step 04 · Barrier finish and circulation",
      detail: "Finishing mist after meridian work. Centella supports the barrier while the scalp cools.",
      actives: ["Centella Asiatica", "Panthenol"],
    },
    kr: {
      name: "쿨링 두피 토닉",
      spec: "4단계 · 센텔라 장벽 & 순환 미스트 · 150ml",
      role: "4단계 · 장벽 마무리와 순환",
      detail: "경락 케어 뒤 마무리 미스트입니다. 센텔라가 장벽을 돕고 두피를 진정시킵니다.",
      actives: ["Centella Asiatica", "Panthenol"],
    },
  },
  {
    id: "kit",
    belt: true,
    mark: "Kit",
    en: {
      name: "Turn-Key Salon Starter Kit",
      spec: "1× 500x Device + 50 Treatment Sets",
      role: "First chair for a single treatment room",
      detail: "One KPS-500× analyzer, 50 scalp-care sets, and an English consultation guide.",
      actives: ["1× 500× device", "50 treatment sets", "English consultation guide"],
    },
    kr: {
      name: "턴키 살롱 스타터 키트",
      spec: "500배 장비 1대 + 트리트먼트 50세트",
      role: "트리트먼트 룸 한 칸을 여는 첫 체어",
      detail: "KPS-500× 분석기 1대, 두피 케어 50세트, 영문 상담 가이드.",
      actives: ["500× 장비 1대", "트리트먼트 50세트", "영문 상담 가이드"],
    },
  },
  {
    id: "pro",
    belt: false,
    popular: true,
    mark: "Pro",
    en: {
      name: "Pro Head Spa Clinic Pack",
      spec: "2× devices · all-in-one machine · 200 consumables",
      role: "Working clinic setup for a full head spa menu",
      detail: "Two KPS-500× devices, an all-in-one scalp machine, 200 consumable sets, and a clinical manual.",
      actives: ["2× 500× devices", "All-in-one scalp machine", "200 consumable sets", "Clinical manual"],
    },
    kr: {
      name: "프로 헤드스파 클리닉 팩",
      spec: "장비 2대 · 올인원 기기 · 소모품 200세트",
      role: "헤드스파 메뉴 전체를 운영하는 클리닉 구성",
      detail: "KPS-500× 2대, 올인원 두피 기기, 소모품 200세트, 클리니컬 매뉴얼.",
      actives: ["500× 장비 2대", "올인원 두피 기기", "소모품 200세트", "클리니컬 매뉴얼"],
    },
  },
  {
    id: "distributor",
    belt: false,
    mark: "Dist",
    en: {
      name: "Regional Distributor Pack",
      spec: "Demo devices · MOQ 500+ · OEM / private label",
      role: "Volume supply and private-label customization",
      detail: "Demo devices for the showroom, supply from 500 units, and OEM or private label from 1,000 units.",
      actives: ["Demo devices", "MOQ 500+ units", "OEM / private label"],
    },
    kr: {
      name: "지역 디스트리뷰터 팩",
      spec: "데모 장비 · MOQ 500+ · OEM / 자체 브랜드",
      role: "물량 공급과 프라이빗 라벨",
      detail: "쇼룸용 데모 장비, 500개부터의 공급, 1,000개부터 OEM·프라이빗 라벨.",
      actives: ["데모 장비", "MOQ 500+", "OEM / 프라이빗 라벨"],
    },
  },
];

export const beltItems = catalog.filter((item) => item.belt);

export function findItem(id: string) {
  return catalog.find((item) => item.id === id);
}

export const tiers: readonly Tier[] = ["sample", "trial", "volume"];

export const ui = {
  en: {
    navAbout: "About",
    navProtocol: "Protocol",
    navPackages: "Packages",
    navTerms: "B2B Terms",
    requestCta: "Request Price List →",
    kicker: "Seoul & Ulsan · Global B2B",
    heroTitle: "Clinical scalp care, elevated.",
    heroSub:
      "500× microscopic scalp diagnostic hardware & CGMP-certified formulations—curated in Korea for global salons and distributors.",
    prev: "Previous products",
    next: "Next products",
    dockTitle: "Build your salon ritual & wholesale quote.",
    dockHint: "Add pieces from the shelf. The tray keeps your MOQ tier.",
    itemsLabel: "Selected",
    tierLabel: "Estimated MOQ",
    emptyTier: "Add a piece",
    preview: "Preview B2B Quote Receipt →",
    roleLabel: "Clinical role",
    activesLabel: "Key actives & specs",
    certsLabel: "Export credentials",
    chooseTier: "B2B tier",
    addTray: "Add to B2B Quote Tray",
    addedTray: "Added to quote tray",
    requestPrice: "Request Direct Wholesale Price",
    close: "Close",
    tierName: {
      sample: "Discovery Sample Unit (DHL Express)",
      trial: "Trial Salon Order (MOQ 200 units)",
      volume: "Distributor / OEM Volume (500–1,000+ units)",
    },
    tierNote: {
      sample: "One discovery unit by DHL or FedEx. USD 100 is credited in full to the first bulk order.",
      trial: "First international salon orders start at 200 mixed units.",
      volume: "Distributor supply from 500 units. OEM and private label from 1,000 units, after deposit.",
    },
    tierShort: {
      sample: "Sample · DHL",
      trial: "MOQ 200",
      volume: "500–1,000+",
    },
    receiptKicker: "K-SCALP LAB",
    receiptTitle: "B2B PROFORMA QUOTE RECEIPT",
    receiptEmpty: "The tray is empty. Add a product from the shelf, then return to this receipt.",
    buyer: "Buyer",
    name: "Full name & title",
    company: "Salon / clinic / company",
    country: "Country & city",
    contact: "WhatsApp number or business email",
    contactPh: "+1 202 555 0100 or buyer@salon.com",
    moqHead: "MOQ note",
    send: "Send Quote Request & Open WhatsApp",
    sent: "WhatsApp opened with this quote.",
    required: "Add a name, company, country, and a valid WhatsApp number or email.",
    aboutEyebrow: "About the desk",
    aboutTitle: "A Seoul & Ulsan export desk for Korean head spa.",
    aboutBody:
      "Korea Premium Scalp Lab is the global B2B and R&D desk. We bundle Korean 500× diagnostic hardware with CGMP and ISO 22716 scalp formulations into turn-key packages for salons, trichology clinics, and regional distributors. Production sits with a partnered facility in Ulsan. The commercial desk is in Seoul and Ulsan.",
    aboutBadge: "Partnered R&D & Manufacturing — Seoul & Ulsan, South Korea",
    aboutPhotoAlt: "Korean researcher at a formulation bench in a bright cosmetic laboratory",
    stats: ["CGMP & ISO 22716 Certified", "500× Clinical Optics", "MOQ From 200 Units"],
    protocolEyebrow: "4-Step Protocol",
    protocolTitle: "One sequence, from the scan to the ampoule.",
    protocolLede: "Staff can repeat it. Guests can see it on the analyzer screen.",
    packagesEyebrow: "Turn-key packages",
    packagesTitle: "Three ways to enter the menu.",
    packagesLede: "Wholesale figures are issued in USD on the proforma, after this request.",
    popular: "Most requested",
    addPackage: "Add package to quote",
    termsEyebrow: "Manufacturing & terms",
    termsTitle: "Korean production, stated before the quote.",
    faqTitle: "Buyer questions",
    footer:
      "Korea Premium Scalp Lab — Global B2B & R&D Division, Seoul & Ulsan, Republic of Korea",
    trade: "Export terms: EXW / FOB Korea. Worldwide express on confirmed orders.",
    langLabel: "Language",
  },
  kr: {
    navAbout: "소개",
    navProtocol: "프로토콜",
    navPackages: "패키지",
    navTerms: "B2B 조건",
    requestCta: "가격표 요청 →",
    kicker: "서울 & 울산 · 글로벌 B2B",
    heroTitle: "임상 두피 케어, 한 단 위로.",
    heroSub:
      "500× 미세 두피 진단 장비와 CGMP 인증 포뮬러. 글로벌 살롱과 디스트리뷰터를 위해 한국에서 구성합니다.",
    prev: "이전 제품",
    next: "다음 제품",
    dockTitle: "살롱 루틴과 도매 견적을 구성하세요.",
    dockHint: "선반에서 제품을 담으면 트레이가 MOQ 구간을 기억합니다.",
    itemsLabel: "선택",
    tierLabel: "예상 MOQ",
    emptyTier: "제품을 담으세요",
    preview: "B2B 견적서 미리보기 →",
    roleLabel: "프로토콜에서의 역할",
    activesLabel: "주요 성분 & 사양",
    certsLabel: "수출 증빙",
    chooseTier: "B2B 구간",
    addTray: "B2B 견적 트레이에 담기",
    addedTray: "견적 트레이에 담았습니다",
    requestPrice: "도매가 바로 요청",
    close: "닫기",
    tierName: {
      sample: "디스커버리 샘플 (DHL 익스프레스)",
      trial: "살롱 트라이얼 오더 (MOQ 200개)",
      volume: "디스트리뷰터 / OEM 물량 (500–1,000개+)",
    },
    tierNote: {
      sample: "DHL 또는 FedEx로 샘플 1유닛. USD 100은 첫 벌크 오더에 전액 크레딧됩니다.",
      trial: "첫 해외 살롱 오더는 혼합 200개부터입니다.",
      volume: "디스트리뷰터 공급은 500개부터. OEM·프라이빗 라벨은 계약금 이후 1,000개부터.",
    },
    tierShort: {
      sample: "샘플 · DHL",
      trial: "MOQ 200",
      volume: "500–1,000+",
    },
    receiptKicker: "K-SCALP LAB",
    receiptTitle: "B2B 가견적 영수증",
    receiptEmpty: "트레이가 비어 있습니다. 선반에서 제품을 담은 뒤 영수증으로 돌아오세요.",
    buyer: "바이어",
    name: "이름 & 직함",
    company: "살롱 / 클리닉 / 회사",
    country: "국가 & 도시",
    contact: "WhatsApp 번호 또는 업무 이메일",
    contactPh: "+82 10 0000 0000 또는 buyer@salon.com",
    moqHead: "MOQ 메모",
    send: "견적 요청 보내기 · WhatsApp 열기",
    sent: "이 견적으로 WhatsApp을 열었습니다.",
    required: "이름, 회사, 국가, 그리고 올바른 WhatsApp 번호나 이메일을 입력하세요.",
    aboutEyebrow: "데스크 소개",
    aboutTitle: "한국 헤드스파를 위한 서울·울산 수출 데스크.",
    aboutBody:
      "Korea Premium Scalp Lab은 글로벌 B2B·R&D 데스크입니다. 한국의 500× 진단 장비와 CGMP·ISO 22716 두피 포뮬러를 묶어 살롱, 트리콜로지 클리닉, 지역 디스트리뷰터용 턴키 패키지로 구성합니다. 생산은 울산 파트너 시설, 영업 데스크는 서울과 울산입니다.",
    aboutBadge: "파트너 R&D & 제조 — 서울 & 울산, 대한민국",
    aboutPhotoAlt: "밝은 화장품 연구실 벤치에 선 한국 여성 연구원",
    stats: ["CGMP & ISO 22716 인증", "500× 임상 광학", "MOQ 200개부터"],
    protocolEyebrow: "4단계 프로토콜",
    protocolTitle: "스캔에서 앰플까지, 하나의 순서.",
    protocolLede: "스태프가 반복할 수 있고, 게스트는 분석기 화면으로 볼 수 있습니다.",
    packagesEyebrow: "턴키 패키지",
    packagesTitle: "메뉴에 들어가는 세 가지 방법.",
    packagesLede: "도매 금액은 이 요청 이후 USD 가견적으로 발행합니다.",
    popular: "가장 많은 요청",
    addPackage: "패키지를 견적에 담기",
    termsEyebrow: "제조 & 조건",
    termsTitle: "견적 전에 밝히는 한국 생산 조건.",
    faqTitle: "바이어 질문",
    footer: "Korea Premium Scalp Lab — 글로벌 B2B & R&D 부문, 서울 & 울산, 대한민국",
    trade: "수출 조건: EXW / FOB Korea. 확정 오더는 전 세계 특송.",
    langLabel: "언어",
  },
} as const;

export const steps = {
  en: [
    { n: "01", title: "500× Microscopic Diagnosis", text: "Pores, sebum, and erythema, shown on screen." },
    { n: "02", title: "Deep Scaling & Detox", text: "Botanical exfoliation and follicle clearing." },
    { n: "03", title: "Circulation & Meridian", text: "Scalp blood-flow and meridian work." },
    { n: "04", title: "Targeted Infusion", text: "Anti-hair loss ampoules and a cooling tonic." },
  ],
  kr: [
    { n: "01", title: "500× 미세 진단", text: "모공, 피지, 홍반을 화면으로 보여 줍니다." },
    { n: "02", title: "딥 스케일링 & 디톡스", text: "보태니컬 각질 정리와 모낭 클리어링." },
    { n: "03", title: "순환 & 경락", text: "두피 혈행과 경락 케어." },
    { n: "04", title: "타깃 인퓨전", text: "탈모 완화 앰플과 쿨링 토닉." },
  ],
} as const;

export const terms = {
  en: [
    ["Trial MOQ", "200 mixed units for first-time international salons"],
    ["Distributor quantity", "MOQ 500+ on the Regional Distributor Pack"],
    ["Samples", "USD 100 discovery unit by DHL or FedEx, credited in full to the first bulk order"],
    ["Payment", "Bank T/T, Payoneer USD/EUR, PayPal for samples, Western Union"],
    ["OEM / Private label", "From 1,000+ units. Package design starts after the deposit"],
    ["Export documents", "Commercial Invoice, Packing List, COA, MSDS, full English INCI"],
    ["Facility", "Partnered CGMP & ISO 22716 facility in Ulsan, South Korea"],
    ["Origin", "100% Made in Korea"],
    ["Trade terms", "EXW / FOB Korea, worldwide express on confirmed orders"],
  ],
  kr: [
    ["트라이얼 MOQ", "첫 해외 살롱은 혼합 200개"],
    ["디스트리뷰터 수량", "지역 디스트리뷰터 팩 MOQ 500+"],
    ["샘플", "DHL/FedEx 디스커버리 유닛 USD 100, 첫 벌크 오더에 전액 크레딧"],
    ["결제", "은행 T/T, Payoneer USD/EUR, 샘플은 PayPal, Western Union"],
    ["OEM / 프라이빗 라벨", "1,000개 이상. 패키지 디자인은 계약금 이후"],
    ["수출 서류", "Commercial Invoice, Packing List, COA, MSDS, 영문 INCI 전체"],
    ["시설", "울산 파트너 CGMP & ISO 22716 시설"],
    ["원산지", "100% 한국 제조"],
    ["거래 조건", "EXW / FOB Korea, 확정 오더 전 세계 특송"],
  ],
} as const;

export const faqs = {
  en: [
    {
      q: "What is the minimum order quantity (MOQ) for first-time international salons?",
      a: "First-time international salons start at 200 mixed units.",
    },
    {
      q: "How does the Paid Sample Kit work, and is it refundable?",
      a: "The discovery sample is USD 100 and ships express by DHL or FedEx. The USD 100 is credited in full toward the first bulk order. It is not a cash refund.",
    },
    {
      q: "Can we customize packaging with our own salon or brand logo (OEM / private label)?",
      a: "OEM and private label, including your salon or brand logo, are available from 1,000+ units. Package design starts after the deposit.",
    },
    {
      q: "What export and customs documents do you provide?",
      a: "Confirmed orders include a Commercial Invoice, Packing List, COA, MSDS, and a full English ingredient list.",
    },
    {
      q: "What payment methods do you accept?",
      a: "Bank T/T wire, Payoneer in USD or EUR, PayPal for sample payments, and Western Union.",
    },
  ],
  kr: [
    {
      q: "첫 해외 살롱의 최소 주문 수량(MOQ)은 얼마인가요?",
      a: "첫 해외 살롱은 혼합 200개부터입니다.",
    },
    {
      q: "유료 샘플은 어떻게 작동하며, 환불되나요?",
      a: "디스커버리 샘플은 USD 100이며 DHL 또는 FedEx로 발송합니다. USD 100은 첫 벌크 오더에 전액 크레딧됩니다. 현금 환불은 아닙니다.",
    },
    {
      q: "살롱·브랜드 로고로 패키지를 바꿀 수 있나요 (OEM / 프라이빗 라벨)?",
      a: "로고를 포함한 OEM·프라이빗 라벨은 1,000개 이상부터 가능합니다. 패키지 디자인은 계약금 이후 시작합니다.",
    },
    {
      q: "수출·통관 서류는 무엇을 제공하나요?",
      a: "확정 오더에는 Commercial Invoice, Packing List, COA, MSDS, 영문 전성분표가 포함됩니다.",
    },
    {
      q: "결제 수단은 무엇인가요?",
      a: "은행 T/T, Payoneer USD/EUR, 샘플은 PayPal, Western Union.",
    },
  ],
} as const;

export function topTier(lines: readonly { tier: Tier }[]): Tier | null {
  if (lines.length === 0) return null;
  const rank: Record<Tier, number> = { sample: 1, trial: 2, volume: 3 };
  return lines.reduce<Tier>((best, line) => (rank[line.tier] > rank[best] ? line.tier : best), "sample");
}

export function quoteText(
  locale: Locale,
  lines: readonly { id: string; tier: Tier }[],
  buyer: { name: string; company: string; country: string; contact: string },
) {
  const t = ui[locale];
  const rows = lines
    .map((line) => {
      const item = findItem(line.id);
      const name = item ? item[locale].name : line.id;
      return `- ${name} — ${t.tierName[line.tier]}`;
    })
    .join("\n");
  return [
    "K-SCALP LAB B2B quote request",
    "https://kscalplab.com",
    "",
    rows || "- (no items)",
    "",
    `${t.name}: ${buyer.name}`,
    `${t.company}: ${buyer.company}`,
    `${t.country}: ${buyer.country}`,
    `${t.contact}: ${buyer.contact}`,
  ].join("\n");
}

export function whatsappHref(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
