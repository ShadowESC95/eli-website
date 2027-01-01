import type { Metadata } from "next";

import { DOWNLOAD } from "../components/chrome";
import { PRICE_LATER, ProductPage, type ProductInfo } from "../components/product";

/* Figures from ELI Legal's README, docs/5_legal_and_compliance/02_eu_ai_act.md, docs/6_manuals and its
   licence's Product Schedule at 0.8.25. Screenshots are the program itself, taken offscreen with an empty
   data folder and a demo administrator. */

export const metadata: Metadata = {
  title: "ELI Legal — governed legal case preparation",
  description:
    "ELI Legal prepares a dispute's papers, checked law and a source-linked analysis for a named human to review. High-risk AI under the EU AI Act; conformity assessment not yet complete. Runs on your own machines.",
};

const W = 1480, H = 920;

const p: ProductInfo = {
  kicker: "Sold on its own · ELI Legal 0.8.25 · Windows · macOS · Linux",
  name: "ELI Legal",
  price: PRICE_LATER, // "79.99"
  priceNote: "pay once · updates through 1.x included",
  tagline:
    "It takes the papers in a dispute, establishes what is said and by whom, finds and checks the law, and assembles a source-linked analysis for a named human to review. It stops before the decision.",
  intro: [
    "Every finding is a located passage that has passed its checks. Each authority gets three — does it exist, is it still good law on the matter's relevant date, and does it say what it is quoted as saying — and anything that fails is held for a person to decide. A named reviewer, never the person who started the run, approves the exact version of the report, and every step goes into a tamper-evident audit ledger.",
    "For judges, tribunal members, arbitrators and their secretaries; mediators and conciliators; solicitors, barristers, in-house counsel and paralegals; and the governance officers who oversee them. It runs entirely on the organisation's own machines: as a desktop application, a browser application served from that machine, and a command line.",
  ],
  stats: [
    { value: "3", label: "checks on every authority: it exists, it is good law on the date, it says what it is quoted for" },
    { value: "100%", label: "of pages accounted for: a page it cannot read holds the run for a person" },
    { value: "2", label: "people at least: the one who starts a run never approves its report" },
    { value: "0", label: "verdicts, awards or settlement terms: it stops before the decision" },
  ],
  sections: [
    { kicker: "A case, step by step", title: "A guided walkthrough from the first paper.",
      body: [
        "A new case is set up in order: who the work is for, the case itself, the parties and the questions, then the papers. Nothing is skipped, and the run knows what it is for before it reads a page.",
        "PDF, DOCX, ODT, RTF, HTML, e-mail and text become paragraphs with page and paragraph locators. Originals are stored once, read-only, under their SHA-256 hash. Scans and photos are read by OCR on the same machine, marked as OCR with their confidence; a page read with low confidence holds the run.",
      ],
      shot: { src: "/images/legal/walkthrough.webp", w: W, h: H, alt: "Start a new case", caption: "Starting a case: each part in order." } },
    { kicker: "The run", title: "Every finding checked before it is a finding.",
      body: [
        "Facts are quoted word for word with their date, party and locator. Every authority gets three checks: does it exist, is it still good law on the matter's relevant date, and does it say what it is quoted as saying. A finding is verified only when every check its kind requires has passed, and a held finding holds everything that relies on it.",
        "Two models agreeing is not verification. Anything that fails is held for a person to decide.",
      ],
      shot: { src: "/images/legal/workflow.webp", w: W, h: H, alt: "The case-preparation workflow", caption: "The run, stage by stage, with its gates." } },
    { kicker: "Accountable by design", title: "Every step has a mandate, and every step is written down.",
      body: [
        "Each agent in the run has a mandate: what it reads, what it writes, what it may never do. A named reviewer, never the person who started the run, approves the exact version of the report. Every step goes into a tamper-evident audit ledger.",
      ],
      shot: { src: "/images/legal/agents.webp", w: W, h: H, alt: "The agents and their mandates", caption: "The agents and their mandates." } },
    { kicker: "Compliance", title: "Every requirement that applies, and where it stands.",
      body: [
        "The compliance workspace shows every requirement of the instruments that apply as met by the software, met, waiting for your organisation, or review due. Organisational duties are recorded as actions under a named person, and routine checks run every day.",
        "Its offline switch is enforced by the operating system's kernel: a seccomp filter on Linux, the kernel sandbox on macOS and a firewall rule on Windows refuse every network connection ELI Legal makes.",
      ],
      shot: { src: "/images/legal/compliance.webp", w: W, h: H, alt: "The compliance register", caption: "The compliance register." } },
  ],
  faq: [
    { q: "Does it decide the case?", a: "No. It establishes what is said and by whom, finds and checks the law, and assembles a source-linked analysis for a named person to review. It renders no verdict, award, recommendation on the merits or settlement terms." },
    { q: "Where does it run?", a: "Entirely on your organisation's own machines: as a desktop application, as a browser application served from that machine, and as a command line." },
    { q: "Who is it for?", a: "Judges, tribunal members, arbitrators and their secretaries; mediators and conciliators; solicitors, barristers, in-house counsel and paralegals; and the governance officers who oversee them." },
    { q: "What if a document can't be read?", a: "It is reported, and the run holds until a named person deals with it. Every page is accounted for." },
    { q: "Is it part of the ELI v3 Suite?", a: "No. ELI Legal is sold on its own, paid once, with updates through 1.x; its price is to be confirmed." }, // €79.99
  ],
  shots: [
    { src: "/images/legal/walkthrough.webp", w: W, h: H, alt: "Start a new case: a guided walkthrough", caption: "A case in eleven parts, in order: who the work is for, the case, the parties and questions, the team and reviewer, the sources, the papers, the run, the holds, review, release." },
    { src: "/images/legal/workflow.webp", w: W, h: H, alt: "The case-preparation workflow", caption: "The run: intake, document reading, fact extraction, the three checks on every authority, the gatekeeper, analysis and the named reviewer." },
    { src: "/images/legal/agents.webp", w: W, h: H, alt: "The agents and their mandates", caption: "Every step has a mandate: what it reads, what it writes, what it may never do." },
    { src: "/images/legal/compliance.webp", w: W, h: H, alt: "The compliance register", caption: "Compliance: every requirement of the instruments that apply, shown as met by the software, met, or waiting for your organisation." },
    { src: "/images/legal/laws-and-standards.webp", w: W, h: H, alt: "Law and standards packages", caption: "Laws and standards: the packages that apply to a matter, each with its scope and when it was last checked." },
    { src: "/images/legal/home.webp", w: W, h: H, alt: "ELI Legal's home page", caption: "Home: what is waiting for you, the routine checks and your organisation's compliance at a glance." },
  ],
  features: [
    { title: "Every page accounted for", body: "PDF, DOCX, ODT, RTF, HTML, e-mail and text become paragraphs with page and paragraph locators; originals are stored once, read-only, under their SHA-256. Scans are read by OCR on the same machine, and a page it cannot read holds the run." },
    { title: "Facts word for word", body: "Facts are quoted verbatim with their date, party and locator; issues proposed by a model are labelled as proposed." },
    { title: "Three checks, then a gate", body: "Citation, current law and proposition: a finding is verified only when every check its kind requires has passed, and a held finding holds everything that relies on it. Two models agreeing is not verification." },
    { title: "Human review and controlled release", body: "A named reviewer approves the exact version and acknowledges each stated limit; nobody approves a run they started. Release is staged for entitled recipients: nothing is sent." },
    { title: "Tamper-evident ledger", body: "Every step, hold, decision and release in a signed chain, with how each person proved who they were; an evidence pack exports for any run." },
    { title: "Roles and clearances", body: "Adjudicator, neutral facilitator and party representative profiles; material a person is not cleared for is withheld with the reason, never the content." },
    { title: "Law as data", body: "Packs for the EU (default), Ireland, Germany, France, England and Wales, US federal law and international arbitration, holding courts and citation grammar only — no rules of law. Live official sources for the EU and the UK once approved." },
    { title: "Compliance workspace", body: "17 law, regulation and standards packages (EU AI Act, GDPR, the Council of Europe AI convention, ISO/IEC 42001, fair trial and others); daily checks on good law, package freshness and the originals; Annex IV documentation drafted from its own records." },
    { title: "Secure and offline", body: "Databases encrypted with SQLCipher and files with AES-256-GCM; passphrase sign-in with a second factor; a hard offline switch that has the operating system refuse every connection." },
  ],
  requirements: [
    ["Systems", "Windows 10 or 11, x64 (installer); macOS 14 or newer on Apple silicon or 13.5 or newer on Intel (.dmg); Ubuntu and Debian (.deb); any x86-64 Linux with glibc 2.35 or newer (AppImage, .run, archive)."],
    ["Without a model", "Any 64-bit processor, 4 GB of RAM, 500 MB of disk plus twice the size of your case documents."],
    ["With a local model", "16 GB of RAM or more (32 GB for larger models), an optional graphics card (NVIDIA, AMD, Intel or Apple), 5–20 GB for the model. A model is optional: without one, facts are chosen by rule and no arguments are drafted."],
    ["ELI v3", "Not needed. On a computer with ELI v3 it can use ELI v3's models and graphics pack."],
    ["OCR", "Scans need Tesseract (and Poppler for PDF pages) on the same machine."],
    ["Licence", "A licence key per seat, checked offline. The seven-day trial is for practice matters only; a real matter needs a paid licence and a signed deployment authorisation."],
  ],
  status: [
    "ELI Legal is a high-risk AI system under the EU AI Act (Article 6(2) and Annex III, point 8(a)). Its conformity assessment, EU declaration of conformity, CE marking and EU database registration are not done. It is working software, not an assured product.",
    "Its licence forbids use that requires a conformity-assessed system until we state in writing that the assessment is complete. It gives no legal advice and is not a substitute for a qualified lawyer; it renders no verdict, award, recommendation on the merits or settlement terms, and its output must not be presented as if it did.",
    "It has not yet been validated on real matters, and no jurisdiction pack has yet been signed off by a lawyer qualified in that jurisdiction. The builds are not code-signed.",
  ],
  actions: [
    { label: "Download", href: DOWNLOAD, primary: true },
    { label: "Pricing", href: "/#pricing" },
  ],
};

export default function Page() {
  return <ProductPage p={p} />;
}
