import Image from "next/image";
import Link from "next/link";

export const MARKETPLACE = "https://plugins.geteli.tech";
export const DOWNLOAD = "/download/";
export const REPO = "https://github.com/ShadowESC95/ELI_v3.0";

/** The bar at the top of every page. On the home page its links are sections of that page. */
export function Nav({ home = true }: { home?: boolean }) {
  const at = (hash: string) => (home ? hash : `/${hash}`);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[color:var(--bg)]/70 border-b border-[color:var(--line)]">
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/eli-icon.png" alt="" width={28} height={28} priority className="rounded-lg logo-glow" />
          <span className="text-lg font-bold tracking-[.16em] grad">ELI</span>
        </Link>
        <div className="flex items-center gap-7 text-sm">
          <a href={at("#what")} className="hidden lg:block text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Capabilities</a>
          <a href={at("#products")} className="hidden md:block text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Products</a>
          <a href={at("#pricing")} className="hidden sm:block text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Pricing</a>
          <a href={at("#private")} className="hidden lg:block text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Privacy</a>
          <a href={MARKETPLACE} className="hidden sm:block text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Marketplace</a>
          <Link href={DOWNLOAD} className="btn btn-primary !py-2 !px-4 !text-sm">Download</Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <hr className="rule-fade" />
      <div className="mx-auto max-w-7xl px-6 py-14 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between text-sm">
        <div className="flex items-center gap-3">
          <Image src="/eli-icon.png" alt="" width={24} height={24} className="rounded logo-glow" />
          <p className="text-[color:var(--mut)]">
            © {new Date().getFullYear()} Jason Fitzgibbon Bridgeman · All rights reserved
          </p>
        </div>
        <div className="flex gap-7">
          <a href={MARKETPLACE} className="text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Marketplace</a>
          <a href={REPO} className="text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">GitHub</a>
          <Link href={DOWNLOAD} className="text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Download</Link>
          <Link href="/terms/" className="text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Terms</Link>
          <Link href="/privacy/" className="text-[color:var(--fg-dim)] hover:text-[color:var(--accent)] transition">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
