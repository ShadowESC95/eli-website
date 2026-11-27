"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

export type OS = "windows" | "macos" | "linux";

export type File = {
  name: string;
  url: string;
  size: number;
  sha256: string;
  os: OS | "any";
  arch?: string;
  kind: string;
  label: string;
  rank: number;
};

export type Version = { version: string; tag: string; date: string; notes: string; files: File[] };

export type Product = {
  id: string;
  name: string;
  kind: "core" | "addon";
  tagline: string;
  recommended?: boolean;
  repo: string;
  versions: Version[];
};

const SYSTEMS: { id: OS; label: string }[] = [
  { id: "windows", label: "Windows" },
  { id: "macos", label: "macOS" },
  { id: "linux", label: "Linux" },
];

function detectOS(): OS {
  if (typeof navigator === "undefined") return "windows";
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = (nav.userAgentData?.platform || nav.platform || nav.userAgent || "").toLowerCase();
  if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "macos";
  if (p.includes("linux") || p.includes("x11") || p.includes("cros")) return "linux";
  return "windows";
}

const noChange = () => () => {};

function size(bytes: number): string {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
  if (bytes >= 1024 ** 2) return `${Math.round(bytes / 1024 ** 2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function systemName(os: OS | "any"): string {
  return os === "any" ? "Any system" : SYSTEMS.find((s) => s.id === os)!.label;
}

function OSIcon({ os, className = "w-4 h-4" }: { os: OS; className?: string }) {
  if (os === "windows")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M3 5.5 10.5 4.4v7.1H3zm8.5-1.2L21 3v8.5h-9.5zM3 12.5h7.5v7.1L3 18.5zm8.5 0H21V21l-9.5-1.3z" />
      </svg>
    );
  if (os === "macos")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.7 1.3-2.7s-2.5-1-2.4-4.1zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2c-2 0-3.3 1.7-3.3 4.2 0 1.6.4 2.4-.4 3.7-.9 1.4-2.8 3.5-2.8 6 0 .8.2 1.4.6 2-.9.3-1.6.8-1.6 1.6 0 1.3 1.9 1.7 3.5 2 .9.2 1.7.5 2.4.5.6 0 1-.2 1.5-.4.4.2.9.4 1.5.4.7 0 1.5-.3 2.4-.5 1.6-.3 3.5-.7 3.5-2 0-.8-.7-1.3-1.6-1.6.4-.6.6-1.2.6-2 0-2.5-1.9-4.6-2.8-6-.8-1.3-.4-2.1-.4-3.7C15.3 3.7 14 2 12 2zm-1.3 3.6c.4 0 .7.5.7 1.1s-.3 1.1-.7 1.1-.7-.5-.7-1.1.3-1.1.7-1.1zm2.6 0c.4 0 .7.5.7 1.1s-.3 1.1-.7 1.1-.7-.5-.7-1.1.3-1.1.7-1.1zM12 8.8c.9 0 2 .6 2 1.1 0 .4-1.2 1-2 1s-2-.6-2-1c0-.5 1.1-1.1 2-1.1z" />
    </svg>
  );
}

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        });
      }}
      className="font-mono text-[11px] px-2 py-0.5 rounded border border-[color:var(--line)] text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition"
      title="Copy the SHA-256 checksum"
    >
      {done ? "copied" : "sha-256"}
    </button>
  );
}

/** Release notes as simple text: headings, bullets, `code` and links; nothing is run. */
function Notes({ text }: { text: string }) {
  const lines = text.replace(/\r/g, "").split("\n").filter((l) => !/^<!--/.test(l.trim()));
  const inline = (s: string, key: number) => {
    const parts = s.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g);
    return (
      <span key={key}>
        {parts.map((part, i) => {
          const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (link) return <a key={i} href={link[2]} className="text-[color:var(--accent)] hover:underline">{link[1]}</a>;
          if (/^`[^`]+`$/.test(part)) return <code key={i} className="font-mono text-[.85em] text-[color:var(--fg)]">{part.slice(1, -1)}</code>;
          if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i} className="text-[color:var(--fg)]">{part.slice(2, -2)}</strong>;
          return part;
        })}
      </span>
    );
  };
  return (
    <div className="space-y-2 text-sm leading-relaxed text-[color:var(--fg-dim)]">
      {lines.map((l, i) => {
        const t = l.trim();
        if (!t) return null;
        if (/^#{1,6}\s/.test(t)) return <p key={i} className="font-semibold text-[color:var(--fg)] pt-2">{inline(t.replace(/^#+\s*/, ""), i)}</p>;
        if (/^[-*]\s/.test(t)) return <p key={i} className="pl-4 relative before:content-['·'] before:absolute before:left-1 before:text-[color:var(--accent)]">{inline(t.slice(2), i)}</p>;
        return <p key={i}>{inline(t, i)}</p>;
      })}
    </div>
  );
}

function FileRow({ f, primary = false }: { f: File; primary?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 border-t border-[color:var(--line)] first:border-t-0">
      <div className="min-w-0 flex-1">
        <p className={`text-sm ${primary ? "text-[color:var(--fg)] font-medium" : "text-[color:var(--fg)]"}`}>{f.label}</p>
        <p className="font-mono text-[11px] text-[color:var(--mut)] truncate">{f.name}</p>
      </div>
      <span className="font-mono text-xs text-[color:var(--fg-dim)] w-16 text-right">{size(f.size)}</span>
      {f.sha256 ? <Copy text={f.sha256} /> : <span className="w-[58px]" />}
      <a href={f.url} className="btn btn-ghost !py-1.5 !px-3 !text-xs" download>Download</a>
    </div>
  );
}

function ProductCard({ p, os, setOS, big }: { p: Product; os: OS; setOS: (os: OS) => void; big?: boolean }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<"" | "notes" | "all">("");
  const v = p.versions[index];
  const forOS = useMemo(() => (v ? v.files.filter((f) => f.os === os) : []), [v, os]);
  const systems = useMemo(() => SYSTEMS.filter((s) => v?.files.some((f) => f.os === s.id)), [v]);
  const extras = useMemo(() => (v ? v.files.filter((f) => f.os === "any") : []), [v]);
  const best = forOS[0];

  if (!v) {
    return (
      <article className={`card p-7 ${big ? "sm:p-10" : ""} flex flex-col`}>
        <div className="flex items-center gap-3 mb-3">
          <h3 className="text-xl font-semibold">{p.name}</h3>
          <span className="chip !text-[10px] !px-2 !py-0.5">Coming soon</span>
        </div>
        <p className="text-sm text-[color:var(--fg-dim)] leading-relaxed">{p.tagline}</p>
        <p className="mt-6 text-sm text-[color:var(--mut)]">
          Its first release is on the way: installers for Windows, macOS and Linux will appear here.
        </p>
      </article>
    );
  }

  return (
    <article className={`card p-7 ${big ? "sm:p-10" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className={`${big ? "text-3xl" : "text-xl"} font-semibold`}>{p.name}</h3>
            {p.recommended && <span className="chip !text-[10px] !px-2 !py-0.5">Recommended</span>}
            {p.kind === "addon" && <span className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--mut)]">Add-on</span>}
          </div>
          <p className={`mt-2 text-[color:var(--fg-dim)] leading-relaxed ${big ? "max-w-2xl" : "text-sm"}`}>{p.tagline}</p>
        </div>
        <label className="flex items-center gap-2 text-xs text-[color:var(--fg-dim)]">
          <span className="font-mono uppercase tracking-widest">Version</span>
          <select
            value={index}
            onChange={(e) => { setIndex(Number(e.target.value)); setOpen(""); }}
            className="bg-[color:var(--card2)] border border-[color:var(--line)] rounded-lg px-2.5 py-1.5 text-[color:var(--fg)] font-mono text-xs focus:border-[color:var(--accent)] outline-none"
          >
            {p.versions.map((ver, i) => (
              <option key={ver.tag} value={i}>{ver.version}{i === 0 ? " (latest)" : ""} · {ver.date}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Operating system">
        {SYSTEMS.map((s) => {
          const has = systems.some((x) => x.id === s.id);
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={os === s.id}
              onClick={() => setOS(s.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm border transition ${
                os === s.id
                  ? "border-[color:var(--accent)] text-[color:var(--accent)] bg-[rgba(34,211,238,.08)] shadow-[var(--glow)]"
                  : "border-[color:var(--line)] text-[color:var(--fg-dim)] hover:text-[color:var(--fg)]"
              } ${has ? "" : "opacity-45"}`}
            >
              <OSIcon os={s.id} /> {s.label}
            </button>
          );
        })}
      </div>

      {best ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-start">
          <div>
            <a href={best.url} className="btn btn-primary w-full justify-center !py-4" download>
              <OSIcon os={os} className="w-5 h-5" />
              Download for {systemName(os)}
            </a>
            <p className="mt-3 text-center text-xs text-[color:var(--fg-dim)]">
              {best.label} · {size(best.size)} · {p.name} {v.version}
            </p>
            {os === "macos" && forOS.some((f) => f.arch === "x64") && (
              <p className="mt-2 text-center text-xs text-[color:var(--mut)]">An Intel Mac? Choose Intel alongside.</p>
            )}
          </div>
          <div className="rounded-xl border border-[color:var(--line)] bg-[color:var(--card2)] px-4">
            {forOS.map((f, i) => <FileRow key={f.name} f={f} primary={i === 0} />)}
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-[color:var(--fg-dim)]">
          {p.name} {v.version} is not available for {systemName(os)}.{" "}
          {systems.length > 0 && <>It is available for {systems.map((s) => s.label).join(", ")}.</>}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {v.notes.trim() && (
          <button type="button" onClick={() => setOpen(open === "notes" ? "" : "notes")}
                  className="text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-lg border border-[color:var(--line)] text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">
            {open === "notes" ? "Hide" : "What's new"} in {v.version}
          </button>
        )}
        <button type="button" onClick={() => setOpen(open === "all" ? "" : "all")}
                className="text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-lg border border-[color:var(--line)] text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">
          {open === "all" ? "Hide" : "Every file"} · checksums
        </button>
      </div>

      {open === "notes" && (
        <div className="mt-4 rounded-xl border border-[color:var(--line)] bg-[color:var(--card2)] p-5 max-h-[28rem] overflow-auto">
          <Notes text={v.notes} />
        </div>
      )}
      {open === "all" && (
        <div className="mt-4 space-y-5">
          {[...SYSTEMS.map((s) => s.id), "any" as const].map((sys) => {
            const files = v.files.filter((f) => f.os === sys);
            if (!files.length) return null;
            return (
              <div key={sys}>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[color:var(--mut)] mb-1">
                  {sys === "any" ? "Every system: sources, developer files, checksums" : systemName(sys)}
                </p>
                <div className="rounded-xl border border-[color:var(--line)] bg-[color:var(--card2)] px-4">
                  {files.map((f) => <FileRow key={f.name} f={f} />)}
                </div>
              </div>
            );
          })}
          {extras.length === 0 && null}
        </div>
      )}
    </article>
  );
}

export default function Downloads({ products, generated }: { products: Product[]; generated: string }) {
  // the visitor's system, read in the browser (null while the page is built)
  const detected = useSyncExternalStore(noChange, detectOS, () => null);
  const [chosen, setOS] = useState<OS | null>(null);
  const os: OS = chosen ?? detected ?? "windows";
  const cores = products.filter((p) => p.kind === "core");
  const addons = products.filter((p) => p.kind === "addon");

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 sm:pt-24">
          <p className="kicker kicker--bar mb-6">Download · Windows · macOS · Linux</p>
          <h1 className="display text-[2.8rem] sm:text-[4rem]">
            Get <span className="grad">ELI.</span>
          </h1>
          <p className="mt-6 text-lg text-[color:var(--fg-dim)] max-w-2xl leading-relaxed">
            Everything runs on your own computer: no account, no telemetry, nothing sent. Each
            product runs for seven days from its first use; after that a licence covers a number of
            computers, each with its own key.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[color:var(--fg-dim)]">
            {detected ? (
              <span className="inline-flex items-center gap-2">
                <span className="dot-cyan w-2 h-2 rounded-full inline-block" />
                Showing downloads for <strong className="text-[color:var(--fg)]">{systemName(os)}</strong>
                {os !== detected && <> (this computer looks like {systemName(detected)})</>}
              </span>
            ) : (
              <span>Choose your system below.</span>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-10 space-y-6">
        {cores.map((p) => <ProductCard key={p.id} p={p} os={os} setOS={setOS} big={p.recommended} />)}
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-10 pb-24">
        <hr className="rule-fade mb-14" />
        <p className="kicker kicker--bar mb-4">Add-ons</p>
        <h2 className="display text-[2rem] sm:text-[2.6rem]">
          Products of their own, <span className="grad">beside ELI.</span>
        </h2>
        <p className="mt-4 mb-10 text-[color:var(--fg-dim)] max-w-2xl leading-relaxed">
          Each add-on is installed and licensed on its own, with its own seven-day trial. Opened from
          ELI v3 they share its models; an ELI v3 licence can include them.
        </p>
        <div className="grid gap-6 lg:grid-cols-1">
          {addons.map((p) => <ProductCard key={p.id} p={p} os={os} setOS={setOS} />)}
        </div>
        <p className="mt-12 text-xs text-[color:var(--mut)] font-mono">
          Files download directly. Check one with its SHA-256 (the button beside it copies it).
          Listed {generated.slice(0, 10)}.
        </p>
      </section>
    </>
  );
}
