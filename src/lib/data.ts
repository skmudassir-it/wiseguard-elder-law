import type { LucideIcon } from "lucide-react";
import {
  Award,
  FileCheck2,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Home,
  Lock,
  Medal,
  Scale,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const site = {
  name: "WiseGuard Elder Law",
  legalName: "WiseGuard Elder Law LLC",
  url: "https://wiseguard-elder-law.amsitservices.com",
  phone: "(555) 012-3456",
  phoneHref: "tel:+15550123456",
  email: "hello@wiseguardelderlaw.com",
  address: "1180 Harborview Plaza, Suite 400, Portland, OR 97205",
  hours: "Mon–Fri, 8:30am – 5:30pm PT",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Case Studies" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  features: string[];
  process: string[];
};

export const services: Service[] = [
  {
    slug: "estate-planning-for-seniors",
    title: "Estate Planning for Seniors",
    tagline: "Protect your legacy with a plan built around your family",
    short: "Comprehensive estate plans that protect your assets, honor your wishes, and spare your family from probate.",
    description:
      "Estate planning for seniors is about more than documents — it is about peace of mind. We build complete plans including wills, living trusts, powers of attorney, and advance health care directives, all tailored to your family structure, assets, and wishes.\n\nOur attorneys sit with you and the people you trust to map out what happens to your home, savings, and personal belongings. We keep plans current as life changes, so your wishes are always honored.",
    icon: Scale,
    image: "estate-planning-for-seniors.jpg",
    features: [
      "Living trusts that avoid probate",
      "Advance health care directives",
      "Financial powers of attorney",
      "Tax-efficient asset transfers",
      "Family meetings to align everyone",
      "Annual plan reviews & updates",
    ],
    process: [
      "Confidential consultation",
      "Asset & family inventory",
      "Plan design with your input",
      "Signed, notarized, funded",
      "Ongoing reviews & updates",
    ],
  },
  {
    slug: "medicaid-planning",
    title: "Medicaid Planning",
    tagline: "Qualify for care without losing a lifetime of savings",
    short: "Strategic asset protection and eligibility planning so long-term care never exhausts your savings.",
    description:
      "Medicaid long-term care benefits can cover nursing home and in-home care, but the rules are complex — including the five-year look-back period. We help families qualify while protecting as much as possible.\n\nFrom asset protection trusts to spend-down strategies, we build a plan that fits your situation, then manage the application and appeals process end to end.",
    icon: HeartHandshake,
    image: "medicaid-planning.jpg",
    features: [
      "Five-year look-back guidance",
      "Irrevocable asset protection trusts",
      "Spend-down strategies",
      "Eligibility applications & appeals",
      "Community spouse protections",
      "Coordination with elder care advisors",
    ],
    process: [
      "Eligibility review",
      "Asset protection design",
      "Look-back safe implementation",
      "Application submission",
      "Approval & appeals support",
    ],
  },
  {
    slug: "guardianship-and-conservatorship",
    title: "Guardianship & Conservatorship",
    tagline: "Steady, court-ready help when a loved one can no longer decide",
    short: "Compassionate guardianship and conservatorship services that protect vulnerable adults through the courts.",
    description:
      "When cognitive decline makes it impossible for a loved one to make decisions safely, guardianship or conservatorship can provide the legal protection they need. We guide families through the process with sensitivity and speed.\n\nWe handle the petition, evaluations, court appearances, and ongoing reporting — and whenever possible we pursue less-restrictive alternatives first, so your family member keeps as much independence as possible.",
    icon: ShieldCheck,
    image: "guardianship-and-conservatorship.jpg",
    features: [
      "Petitions & court representation",
      "Less-restrictive alternatives first",
      "Emergency & temporary orders",
      "Financial accountings & reporting",
      "Contested hearing support",
      "Coordination with care teams",
    ],
    process: [
      "Situation assessment",
      "Alternatives review",
      "Petition preparation",
      "Court appearances",
      "Ongoing compliance & reporting",
    ],
  },
  {
    slug: "wills-and-trusts",
    title: "Wills & Trusts",
    tagline: "Documents that carry your wishes forward",
    short: "Drafting, funding, and updating wills and trusts so your estate passes smoothly to the people you love.",
    description:
      "A will says who receives what. A trust says how. Together they keep your family out of court and your wishes unambiguous. We draft both with plain-language clarity and make sure every asset is properly titled.\n\nWe also handle amendments, restatements, and trust administration after a loved one passes — including working with successor trustees and beneficiaries through every step.",
    icon: ScrollText,
    image: "wills-and-trusts.jpg",
    features: [
      "Last wills & testaments",
      "Revocable & irrevocable trusts",
      "Asset titling & funding",
      "Beneficiary reviews",
      "Amendments & restatements",
      "Trust administration after loss",
    ],
    process: [
      "Document inventory",
      "Goal-setting session",
      "Drafting & review",
      "Execution & funding",
      "Storage & family briefing",
    ],
  },
  {
    slug: "long-term-care-planning",
    title: "Long-Term Care Planning",
    tagline: "Plan for care costs before a crisis arrives",
    short: "Realistic roadmaps for aging in place, assisted living, or nursing care — before a health crisis forces decisions.",
    description:
      "Care is expensive and decisions are often made in crisis. Long-term care planning puts a roadmap in place early: what care looks like, how it will be paid for, and who decides when.\n\nWe model the costs of in-home care, assisted living, and skilled nursing, then pair private-pay options with insurance and public benefits so the plan holds together financially for the long run.",
    icon: Home,
    image: "long-term-care-planning.jpg",
    features: [
      "Care cost modeling",
      "In-home vs. facility analysis",
      "Long-term care insurance review",
      "Veterans & Medicaid coordination",
      "Caregiver agreement drafting",
      "Crisis decision playbooks",
    ],
    process: [
      "Care goals interview",
      "Cost & funding model",
      "Insurance & benefits review",
      "Family care plan",
      "Annual re-planning",
    ],
  },
  {
    slug: "elder-fraud-protection",
    title: "Elder Fraud Protection",
    tagline: "Stop scams, recover losses, protect dignity",
    short: "Immediate response to financial exploitation, with recovery efforts and durable safeguards for the future.",
    description:
      "Financial exploitation of seniors is epidemic — romance scams, grandparent schemes, contractor fraud, and abuse by trusted insiders. When it happens, speed matters.\n\nOur team helps you freeze accounts, file reports with the right agencies, work with banks and brokers to recover funds, and pursue civil remedies. We then build durable protections — monitoring, account controls, and powers of attorney — so it does not happen again.",
    icon: Lock,
    image: "elder-fraud-protection.jpg",
    features: [
      "Emergency account freezes",
      "Bank & brokerage recovery",
      "Agency & law enforcement reports",
      "Civil recovery litigation",
      "Insider abuse investigations",
      "Ongoing monitoring safeguards",
    ],
    process: [
      "Immediate response call",
      "Evidence preservation",
      "Recovery actions",
      "Formal reports & claims",
      "Prevention plan",
    ],
  },
  {
    slug: "veterans-benefits-planning",
    title: "Veterans Benefits Planning",
    tagline: "Claim the benefits your service earned",
    short: "Aid & Attendance and pension planning that helps veterans and surviving spouses afford quality care.",
    description:
      "The VA Aid & Attendance pension can pay thousands per month toward care for qualifying veterans and surviving spouses — yet most eligible families never apply, and most applications are initially denied.\n\nWe handle eligibility analysis, asset and income structuring, the full application, and appeals. If a veteran was denied, we fight the decision and get it corrected.",
    icon: Medal,
    image: "veterans-benefits-planning.jpg",
    features: [
      "Aid & Attendance qualification",
      "Pension application filing",
      "Asset structuring within VA rules",
      "Appeals of denials",
      "Surviving spouse claims",
      "Coordination with care facilities",
    ],
    process: [
      "Eligibility screening",
      "Benefit math",
      "Document assembly",
      "Application filing",
      "Award & appeals follow-up",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  image: string;
  challenge: string;
  approach: string;
  result: string;
  stats: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "hartmann-estate-transition",
    title: "The Hartmann Estate Transition",
    category: "Estate Planning",
    image: "project-1.jpg",
    challenge:
      "Three adult children, one family business, and no plan. The Hartmanns faced years of probate and a likely family dispute.",
    approach:
      "We built a living trust with a business succession clause, funded every asset, and ran two full family meetings to align everyone on the plan.",
    result:
      "The estate now transfers outside probate, the business stays in the family, and the children co-manage it under clear rules.",
    stats: [
      { label: "Assets protected", value: "$1.4M" },
      { label: "Probate avoided", value: "100%" },
      { label: "Family meetings", value: "2" },
    ],
  },
  {
    slug: "medicaid-approval-in-60-days",
    title: "Medicaid Approval in 60 Days",
    category: "Medicaid Planning",
    image: "project-2.jpg",
    challenge:
      "Margaret needed skilled nursing care costing $9,400/month, with $310K in savings that would have been exhausted in under three years.",
    approach:
      "We structured her assets into a compliant trust, filed the application with a complete documentation package, and pre-empted common deficiency flags.",
    result:
      "Approved in 60 days. Her care is now covered and the trust preserves her savings for her grandchildren.",
    stats: [
      { label: "Approval time", value: "60 days" },
      { label: "Monthly benefit", value: "$8,200" },
      { label: "Savings preserved", value: "$310K" },
    ],
  },
  {
    slug: "protecting-eleanor",
    title: "Protecting Eleanor's Home",
    category: "Elder Fraud & Guardianship",
    image: "project-3.jpg",
    challenge:
      "A trusted neighbor had drained Eleanor's checking account and was pressuring her to sign over her home — her family discovered it weeks too late.",
    approach:
      "Same-day account freezes, a temporary protective order, and an emergency conservatorship. We then pursued recovery through the bank's fraud unit.",
    result:
      "We recovered $210K, canceled the fraudulent deed transfer, and installed durable safeguards including a monitored power of attorney.",
    stats: [
      { label: "Funds recovered", value: "$210K" },
      { label: "Response time", value: "24 hrs" },
      { label: "Fraud halted", value: "Deed + accounts" },
    ],
  },
];

export type Testimonial = { quote: string; name: string; role: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "WiseGuard treated my parents like their own. They explained everything in plain English and had the whole plan done in six weeks.",
    name: "Sarah M.",
    role: "Daughter of clients",
  },
  {
    quote:
      "After my husband passed, they handled the trust administration completely. I never had to speak to a bank or a court.",
    name: "Evelyn R.",
    role: "Trust beneficiary",
  },
  {
    quote:
      "They got my mother approved for Medicaid in two months when two other firms said it would take a year.",
    name: "James T.",
    role: "Son of client",
  },
  {
    quote:
      "The fraud team froze the accounts within hours of our call and recovered most of what was stolen. Remarkable.",
    name: "Diane K.",
    role: "Family caregiver",
  },
  {
    quote:
      "Our veterans benefits were denied twice. WiseGuard appealed and we now receive $2,400 a month for Dad's care.",
    name: "Robert L.",
    role: "Veteran's son",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How much does elder law planning cost?",
    answer:
      "Initial consultations are always free and confidential. Most comprehensive estate plans for seniors range from $2,500 to $6,000 depending on complexity; Medicaid and veterans planning are typically fixed-fee engagements. You will always receive a written quote before any work begins.",
  },
  {
    question: "What is the Medicaid five-year look-back?",
    answer:
      "Medicaid reviews asset transfers made in the five years before application. Gifts during that window can delay eligibility. Proper planning starts before the window — we help families structure transfers compliantly rather than discovering problems at application time.",
  },
  {
    question: "What is the difference between a will and a trust?",
    answer:
      "A will names who receives your assets and who manages your estate, but it must go through probate court. A living trust holds your assets during life and passes them outside probate, with more privacy and control — for example, protecting inheritances from a beneficiary's divorce or creditors.",
  },
  {
    question: "How long does the whole process take?",
    answer:
      "Most estate plans are complete within 4–8 weeks. Medicaid applications typically take 1–3 months once filed. Guardianship emergencies can be addressed within days through temporary orders.",
  },
  {
    question: "When should we start planning?",
    answer:
      "Yesterday is ideal; today is great. The best time is while a parent is still healthy enough to participate in decisions. Every family that waits for a crisis tells us they wish they had called sooner.",
  },
  {
    question: "What is VA Aid & Attendance?",
    answer:
      "A monthly pension from the VA for wartime veterans and surviving spouses who need help with daily activities. It can pay thousands per month toward care, but most applications are denied on first filing — which is exactly why professional preparation pays for itself.",
  },
];

export const stats = [
  { value: "25+", label: "Years of combined experience" },
  { value: "1,200+", label: "Families guided to safety" },
  { value: "$48M+", label: "In assets protected" },
  { value: "98%", label: "Client satisfaction rate" },
];

export const features = [
  {
    icon: HeartPulse,
    title: "Compassion-first counsel",
    description: "We move at your family's pace and treat every client with the dignity they deserve.",
  },
  {
    icon: FileCheck2,
    title: "Certified elder law expertise",
    description: "Attorneys board-certified in elder law, with decades of planning and courtroom experience.",
  },
  {
    icon: Handshake,
    title: "Fixed-fee clarity",
    description: "Written quotes before any work begins. No surprise billing, ever.",
  },
  {
    icon: Users,
    title: "Family-centered process",
    description: "We include the people you trust, so everyone understands the plan and supports it.",
  },
  {
    icon: Award,
    title: "Court-tested results",
    description: "From guardianships to fraud recovery, we win in the hearings that matter.",
  },
  {
    icon: Sparkles,
    title: "Lifelong partnership",
    description: "Plans get reviewed yearly and updated as laws and life change.",
  },
];

export const values = [
  {
    icon: HeartPulse,
    title: "Dignity",
    description: "Every decision starts with the question: does this respect the person we serve?",
  },
  {
    icon: Scale,
    title: "Clarity",
    description: "Legal language translated into plain English, in writing, every time.",
  },
  {
    icon: ShieldCheck,
    title: "Stewardship",
    description: "We treat family assets as if they were our own — because families trust us with everything.",
  },
  {
    icon: Handshake,
    title: "Availability",
    description: "Real humans answer the phone. When a crisis hits, you reach us the same day.",
  },
];

export const pricingTiers = [
  {
    name: "Initial Consultation",
    price: "$0",
    cadence: "first meeting",
    description: "A confidential, no-obligation review of your family's situation and options.",
    features: [
      "90-minute attorney meeting",
      "Situation & risk review",
      "Written summary of options",
      "Clear fixed-fee quote",
      "No obligation to proceed",
    ],
  },
  {
    name: "Comprehensive Planning",
    price: "$2,500+",
    cadence: "per plan",
    description: "A complete, family-ready plan: wills, trusts, powers of attorney, and directives.",
    features: [
      "Full estate plan (wills + trusts)",
      "Powers of attorney & directives",
      "Asset titling & funding",
      "Family briefing session",
      "12 months of free updates",
      "Priority phone access",
    ],
  },
  {
    name: "Ongoing Counsel",
    price: "$1,200",
    cadence: "per year",
    description: "For families who want their plan reviewed and updated every year without thinking about it.",
    features: [
      "Annual plan review & updates",
      "New-law monitoring",
      "Direct attorney hotline",
      "Care-transition support",
      "Discounts on new documents",
      "Veterans & Medicaid check-ins",
    ],
  },
];
