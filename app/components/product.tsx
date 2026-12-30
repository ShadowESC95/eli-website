import Image from "next/image";
import Link from "next/link";

import { DOWNLOAD, Footer, Nav } from "./chrome";

/* One product's page: what it is, what it does, what it looks like (real screenshots and renders of the
   product itself, taken from the program), what it needs and what it is best run on, and where it
   stands. Every figure on a page comes from that product's own documentation. */

export type Shot = { src: string; alt: string; caption: string; w: number; h: number };
export type Table = { headers: string[]; rows: string[][]; note?: string };
/** A part of the product told in depth: what it is, how it works and what it gives you, beside a picture of it. */
export type Section = { kicker?: string; title: string; body: string[]; points?: string[]; shot?: Shot };
export const PRICE_LATER = "To be confirmed";
/** A price as it is shown: "29.99" is €29.99, words stand as they are. */
export const priceShown = (price: string) => (/^\d/.test(price) ? `€${price}` : price);

export type ProductInfo = {
  kicker: string;
  name: string;
  price: string;            // "29.99", PRICE_LATER, or "" for free
  priceText?: string;       // in place of the price, for what is not sold on its own
  priceNote: string;
  tagline: string;
  intro: string[];
  stats?: { value: string; label: string }[];
  sections?: Section[];
  steps?: { title: string; body: string }[];
  faq?: { q: string; a: string }[];
  features: { title: string; body: string }[];
  shots: Shot[];
  requirements: [string, string][];
  hardware?: { title: string; intro?: string; table: Table };
  status?: string[];
  actions: { label: string; href: string; primary?: boolean }[];
};

function Gallery({ shots }: { shots: Shot[] }) {
  if (!shots.length) return null;
  const [lead, ...rest] = shots;
  return (
    <section>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-24">
        <p className="kicker kicker--bar mb-6">See it</p>
        <h2 className="display text-[2rem] sm:text-4xl mb-12">The program itself, <span className="grad">as it is.</span></h2>
        <figure className="card overflow-hidden">
          <Image src={lead.src} alt={lead.alt} width={lead.w} height={lead.h} className="w-full h-auto" priority />
          <figcaption className="p-5 text-sm text-[color:var(--fg-dim)]">{lead.caption}</figcaption>
        </figure>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((s) => (
            <figure key={s.src} className="card overflow-hidden flex flex-col">
              <a href={s.src} target="_blank" rel="noopener" title="Open full size">
                <Image src={s.src} alt={s.alt} width={s.w} height={s.h} className="w-full h-auto" loading="lazy" />
              </a>
              <figcaption className="p-4 text-sm text-[color:var(--fg-dim)] flex-1">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-16">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--line)] grid-cols-2 lg:grid-cols-4">
        {stats.map((x) => (
          <div key={x.label} className="bg-[color:var(--bg)] p-6 sm:p-7">
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tighter grad-cyan">{x.value}</p>
            <p className="mt-2 text-sm text-[color:var(--fg-dim)] leading-snug">{x.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeepDives({ sections }: { sections: Section[] }) {
  return (
    <section>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-24 space-y-28">
        {sections.map((sec, i) => (
          <article key={sec.title} className={`grid gap-10 lg:gap-14 items-center ${sec.shot ? "lg:grid-cols-2" : ""}`}>
            <div className={sec.shot && i % 2 ? "lg:order-2" : ""}>
              {sec.kicker && <p className="kicker kicker--bar mb-5">{sec.kicker}</p>}
              <h2 className="display text-[1.8rem] sm:text-[2.3rem] mb-6">{sec.title}</h2>
              <div className="space-y-4 text-[color:var(--fg-dim)] leading-relaxed">
                {sec.body.map((t) => <p key={t.slice(0, 48)}>{t}</p>)}
              </div>
              {sec.points && sec.points.length > 0 && (
                <ul className="mt-7 space-y-3 text-[.95rem] text-[color:var(--fg-dim)] leading-relaxed">
                  {sec.points.map((pt) => (
                    <li key={pt.slice(0, 48)} className="flex gap-3">
                      <span aria-hidden className="dot-cyan mt-[.55rem] h-1.5 w-1.5 rounded-full shrink-0" />{pt}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {sec.shot && (
              <figure className={`card overflow-hidden ${i % 2 ? "lg:order-1" : ""}`}>
                <a href={sec.shot.src} target="_blank" rel="noopener" title="Open full size">
                  <Image src={sec.shot.src} alt={sec.shot.alt} width={sec.shot.w} height={sec.shot.h} className="w-full h-auto" loading="lazy" />
                </a>
                <figcaption className="p-4 text-sm text-[color:var(--fg-dim)]">{sec.shot.caption}</figcaption>
              </figure>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <section>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-24">
        <p className="kicker kicker--bar mb-6">How it works</p>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((st, i) => (
            <li key={st.title} className="card p-7">
              <p className="font-[family-name:var(--font-geist-mono)] text-xs tracking-widest text-[color:var(--accent)] mb-3">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-lg font-semibold tracking-tight mb-3">{st.title}</h3>
              <p className="text-[color:var(--fg-dim)] leading-relaxed text-[.95rem]">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq({ faq }: { faq: { q: string; a: string }[] }) {
  return (
    <section>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-4xl px-6 py-24">
        <p className="kicker kicker--bar mb-6">Questions</p>
        <h2 className="display text-[2rem] sm:text-4xl mb-10">Asked <span className="grad">and answered.</span></h2>
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="card p-6 group">
              <summary className="cursor-pointer list-none flex justify-between gap-6 font-semibold tracking-tight">
                {f.q}<span aria-hidden className="text-[color:var(--accent)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-[color:var(--fg-dim)] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full text-[.95rem]">
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={k} className={i ? "border-t border-[color:var(--line)]" : ""}>
              <th scope="row" className="text-left align-top font-[family-name:var(--font-geist-mono)] text-[color:var(--accent)] text-xs uppercase tracking-widest p-5 w-[34%] sm:w-[24%]">{k}</th>
              <td className="p-5 text-[color:var(--fg-dim)] leading-relaxed">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Grid({ table }: { table: Table }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-[.92rem] min-w-[640px]">
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col" className="text-left font-[family-name:var(--font-geist-mono)] text-[color:var(--accent)] text-xs uppercase tracking-widest p-4">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r.join("|")} className="border-t border-[color:var(--line)] align-top">
              {r.map((c, i) => (
                <td key={i} className={`p-4 leading-relaxed ${i ? "text-[color:var(--fg-dim)]" : "font-semibold whitespace-nowrap"}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.note && <p className="p-4 border-t border-[color:var(--line)] text-sm text-[color:var(--mut)] leading-relaxed">{table.note}</p>}
    </div>
  );
}

export function ProductPage({ p }: { p: ProductInfo }) {
  return (
    <main className="relative z-0">
      <Nav home={false} />
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-16 sm:pt-24">
          <p className="kicker kicker--bar mb-7">{p.kicker}</p>
          <h1 className="display text-[2.8rem] sm:text-[4rem]">{p.name}</h1>
          <p className="mt-6 text-xl text-[color:var(--fg)] max-w-3xl leading-relaxed">{p.tagline}</p>
          <p className="mt-6">
            <span className="text-4xl font-extrabold tracking-tighter grad-cyan">{p.priceText ?? (p.price ? priceShown(p.price) : "Free")}</span>
            <span className="ml-3 text-sm text-[color:var(--mut)]">{p.priceNote}</span>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {p.actions.map((a) => (
              <a key={a.label} href={a.href} className={`btn ${a.primary ? "btn-primary" : "btn-ghost"}`}>{a.label}</a>
            ))}
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2 max-w-6xl">
            {p.intro.map((t) => (
              <p key={t.slice(0, 40)} className="text-[color:var(--fg-dim)] leading-relaxed">{t}</p>
            ))}
          </div>
        </div>
      </section>

      {p.stats && p.stats.length > 0 && <Stats stats={p.stats} />}
      {p.sections && p.sections.length > 0 && <DeepDives sections={p.sections} />}

      <Gallery shots={p.shots} />

      {p.steps && p.steps.length > 0 && <Steps steps={p.steps} />}

      <section>
        <hr className="rule-fade" />
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="kicker kicker--bar mb-6">{p.sections && p.sections.length ? "And the rest of it" : "What it does"}</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <div key={f.title} className="card card-hover p-7">
                <h3 className="text-lg font-semibold tracking-tight mb-3">{f.title}</h3>
                <p className="text-[color:var(--fg-dim)] leading-relaxed text-[.95rem]">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <hr className="rule-fade" />
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="kicker kicker--bar mb-6">System requirements</p>
          <h2 className="display text-[2rem] sm:text-4xl mb-10">What it <span className="grad">needs.</span></h2>
          <Rows rows={p.requirements} />
          {p.hardware && (
            <div className="mt-16">
              <p className="kicker kicker--bar mb-6">Hardware</p>
              <h3 className="display text-[1.7rem] sm:text-3xl mb-4">{p.hardware.title}</h3>
              {p.hardware.intro && <p className="mb-8 text-[color:var(--fg-dim)] max-w-3xl leading-relaxed">{p.hardware.intro}</p>}
              <Grid table={p.hardware.table} />
            </div>
          )}
          {p.status && p.status.length > 0 && (
            <div className="mt-16 card p-7">
              <p className="kicker mb-4">Where it stands</p>
              <ul className="space-y-3 text-[.95rem] text-[color:var(--fg-dim)] leading-relaxed">
                {p.status.map((s) => (
                  <li key={s.slice(0, 40)} className="flex gap-3">
                    <span aria-hidden className="dot-cyan mt-[.55rem] h-1.5 w-1.5 rounded-full shrink-0" />{s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.price && (
            <p className="mt-12 text-sm text-[color:var(--mut)]">
              7 days free from first use, then a licence for each computer; no account, no subscription.{" "}
              <Link href={DOWNLOAD} className="text-[color:var(--accent)] hover:underline">Downloads</Link> ·{" "}
              <Link href="/terms/" className="text-[color:var(--accent)] hover:underline">Terms of Sale</Link>
            </p>
          )}
        </div>
      </section>
      {p.faq && p.faq.length > 0 && <Faq faq={p.faq} />}
      <Footer />
    </main>
  );
}
