#!/usr/bin/env node
/**
 * Build-time download data: every ELI product's recent releases, each file sorted by system and
 * kind, with its size and SHA-256. Written to app/download/releases.json, which the download page
 * renders as plain HTML: no visitor's browser asks GitHub anything, and the files download
 * straight from the release (no GitHub page in between).
 *
 *   node scripts/releases.mjs          (GITHUB_TOKEN, if set, lifts GitHub's rate limit)
 *
 * When GitHub cannot be reached, the file already committed is kept, so the site still builds.
 */
import { readFile, writeFile } from "node:fs/promises";

const OUT = new URL("../app/download/releases.json", import.meta.url);
const KEEP = 6; // versions per product

export const PRODUCTS = [
  { id: "eli-v3", repo: "ShadowESC95/ELI_v3.0", name: "ELI v3", kind: "core", recommended: true,
    tagline: "The assistant: voice, vision, memory, tools and agents, running entirely on your computer." },
  { id: "eli-v2", repo: "ShadowESC95/ELI_v2.0", name: "ELI v2", kind: "core",
    tagline: "The previous generation, still maintained, for machines and setups that rely on it." },
  { id: "legal", repo: "ShadowESC95/ELI_Legal", name: "ELI Legal", kind: "addon",
    tagline: "Governed legal case preparation: the papers in a dispute, checked law, a source-linked analysis." },
  { id: "vr", repo: "ShadowESC95/ELI_VR", name: "ELI VR", kind: "addon",
    tagline: "ELI's rooms as places to stand in: in a headset, or on a monitor." },
  { id: "creation", repo: "ShadowESC95/ELI_Creation_Station", name: "ELI Creation Station", kind: "addon",
    tagline: "Platform content, images, video, games and code, made on your own computer, with ELI beside you." },
];

/** What a release file is, from its name. rank: lower is offered first for its system. */
export function classify(name) {
  const n = name.toLowerCase();
  const arm = /arm64|aarch64/.test(n);
  const skip = { os: "skip" };
  if (/^release_notes|^wheelhouse.*\.txt$/.test(n)) return skip;
  if (/^sha256sums/.test(n)) return { os: "any", kind: "checksums", label: "Checksums (SHA-256)", rank: 90 };
  if (/sbom|\.cdx\.json$/.test(n)) return { os: "any", kind: "sbom", label: "Software bill of materials", rank: 91 };
  if (/gpl-sources/.test(n)) return { os: "any", kind: "source", label: "GPL sources", rank: 80 };
  if (/-source\.zip$/.test(n)) return { os: "any", kind: "source", label: "Source package", rank: 80 };
  if (/wheelhouse/.test(n)) return { os: "any", kind: "developer", label: `Offline wheelhouse${arm ? " (ARM64)" : ""}`, rank: 71 };
  if (/\.whl$/.test(n)) return { os: "any", kind: "developer", label: "Python wheel", rank: 70 };
  if (/\.exe$/.test(n)) return { os: "windows", arch: arm ? "arm64" : "x64", kind: "installer", label: "Installer", rank: 0 };
  if (/windows.*portable-full\.zip$/.test(n)) return { os: "windows", arch: "x64", kind: "portable", label: "Portable, everything included", rank: 3 };
  if (/windows-arm64-portable\.zip$/.test(n)) return { os: "windows", arch: "arm64", kind: "portable", label: "Portable (ARM64)", rank: 5 };
  if (/windows.*portable\.zip$/.test(n)) return { os: "windows", arch: "x64", kind: "portable", label: "Portable", rank: 4 };
  if (/windows.*\.zip$/.test(n)) return { os: "windows", arch: arm ? "arm64" : "x64", kind: "zip", label: "Zip", rank: 1 };
  if (/\.dmg$/.test(n)) return arm
    ? { os: "macos", arch: "arm64", kind: "dmg", label: "Apple silicon (M1 and later)", rank: 0 }
    : { os: "macos", arch: "x64", kind: "dmg", label: "Intel", rank: 1 };
  if (/macos.*universal.*\.zip$/.test(n)) return { os: "macos", arch: "universal", kind: "zip", label: "Apple silicon and Intel", rank: 0 };
  if (/\.appimage$/.test(n)) return { os: "linux", arch: arm ? "arm64" : "x64", kind: "appimage", label: "AppImage: any distribution, nothing installed", rank: 0 };
  if (/\.deb$/.test(n)) return { os: "linux", arch: arm ? "arm64" : "x64", kind: "deb", label: "Ubuntu, Debian (.deb)", rank: 1 };
  if (/\.run$/.test(n)) return { os: "linux", arch: "x64", kind: "run", label: "Self-installing (.run)", rank: 2 };
  if (/linux.*\.tar\.gz$/.test(n)) return { os: "linux", arch: arm ? "arm64" : "x64", kind: "tarball", label: "Unpack and run (.tar.gz)", rank: 3 };
  if (/\.tar\.gz$/.test(n)) return { os: "any", kind: "developer", label: "Python source distribution", rank: 72 };
  return { os: "any", kind: "other", label: name, rank: 95 };
}

async function get(url, accept = "application/vnd.github+json") {
  const headers = { Accept: accept, "User-Agent": "geteli.tech-build", "X-GitHub-Api-Version": "2022-11-28" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers, redirect: "follow" });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return accept.includes("json") ? res.json() : res.text();
}

function checksums(text) {
  const out = {};
  for (const line of text.split("\n")) {
    const m = line.trim().match(/^([0-9a-f]{64})\s+\*?(.+)$/i);
    if (m) out[m[2].trim().replace(/^.*\//, "")] = m[1].toLowerCase();
  }
  return out;
}

async function product(p) {
  const releases = (await get(`https://api.github.com/repos/${p.repo}/releases?per_page=20`))
    .filter((r) => !r.draft && !r.prerelease)
    .slice(0, KEEP);
  const versions = [];
  for (const r of releases) {
    const sumsAsset = r.assets.find((a) => /^sha256sums/i.test(a.name));
    let sums = {};
    if (sumsAsset) {
      try { sums = checksums(await get(sumsAsset.browser_download_url, "text/plain")); } catch { sums = {}; }
    }
    const files = r.assets
      .map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size, sha256: sums[a.name] || "", ...classify(a.name) }))
      .filter((f) => f.os !== "skip")
      .sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name));
    versions.push({
      version: r.tag_name.replace(/^v/, ""),
      tag: r.tag_name,
      date: (r.published_at || r.created_at || "").slice(0, 10),
      notes: (r.body || "").slice(0, 6000),
      files,
    });
  }
  return { ...p, versions };
}

async function main() {
  let previous = null;
  try { previous = JSON.parse(await readFile(OUT, "utf8")); } catch { previous = null; }
  const out = { generated: new Date().toISOString(), products: [] };
  for (const p of PRODUCTS) {
    try {
      out.products.push(await product(p));
    } catch (err) {
      const kept = previous?.products?.find((q) => q.id === p.id);
      console.warn(`${p.name}: ${err.message}; ${kept ? "keeping the committed list" : "listed as coming soon"}`);
      out.products.push(kept ? { ...kept, ...p, versions: kept.versions } : { ...p, versions: [] });
    }
  }
  await writeFile(OUT, JSON.stringify(out, null, 1) + "\n");
  for (const p of out.products) console.log(`${p.name}: ${p.versions.length} version(s)${p.versions[0] ? `, latest ${p.versions[0].version}` : ""}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
