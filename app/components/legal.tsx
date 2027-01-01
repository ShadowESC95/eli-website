import type { ReactNode } from "react";

import { Footer, Nav } from "./chrome";

/* Who sells ELI, as the terms and the privacy notice name them. EU law (the Consumer Rights
   Directive and the E-Commerce Regulations) asks for a name, a postal address and an email; a VAT
   number too, once registered. Live checkout stays off until `address` is filled in. */
export const SELLER = {
  name: "Jason Fitzgibbon Bridgeman",
  kind: "a sole trader in Ireland",
  email: "clearbuild.tech@proton.me",
  address: "", // postal (geographic) address: to be added before sales open
  vat: "", // VAT number, if registered
};

export const EULA = "https://github.com/ShadowESC95/ELI_v3.0/blob/main/COMMERCIAL_EULA.md";
export const UPDATED = "28 November 2026";

export function Mail() {
  return (
    <a href={`mailto:${SELLER.email}`} className="text-[color:var(--accent)] hover:underline">
      {SELLER.email}
    </a>
  );
}

export function SellerDetails() {
  return (
    <dl className="card p-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[.95rem]">
      <dt className="text-[color:var(--mut)]">Seller</dt>
      <dd>{SELLER.name}, {SELLER.kind}</dd>
      <dt className="text-[color:var(--mut)]">Email</dt>
      <dd><Mail /></dd>
      <dt className="text-[color:var(--mut)]">Postal address</dt>
      <dd>{SELLER.address || <span className="text-[color:var(--fg-dim)]">to be added before sales open</span>}</dd>
      {SELLER.vat && (<><dt className="text-[color:var(--mut)]">VAT number</dt><dd>{SELLER.vat}</dd></>)}
    </dl>
  );
}

export function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold tracking-tight">
        <span className="font-mono text-sm text-[color:var(--accent)] mr-3">{n}</span>{title}
      </h2>
      <div className="mt-4 space-y-4 text-[color:var(--fg-dim)] leading-relaxed">{children}</div>
    </section>
  );
}

export function Points({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="dot-cyan mt-[.6rem] h-1.5 w-1.5 rounded-full shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function LegalPage({ kicker, title, intro, children }:
  { kicker: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <main className="relative z-0">
      <Nav home={false} />
      <article className="mx-auto max-w-3xl px-6 pt-16 pb-24 sm:pt-24">
        <p className="kicker kicker--bar mb-6">{kicker}</p>
        <h1 className="display text-[2.4rem] sm:text-[3.4rem]">{title}</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[color:var(--mut)]">Last updated {UPDATED}</p>
        <div className="mt-8 text-lg text-[color:var(--fg-dim)] leading-relaxed">{intro}</div>
        <div className="mt-10"><SellerDetails /></div>
        {children}
      </article>
      <Footer />
    </main>
  );
}
