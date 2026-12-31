import Link from "next/link";
import type { ReactNode } from "react";
import type { Figure } from "@/lib/figures";

export function SvHeader() {
  return (
    <header className="sticky top-0 z-20 backdrop-blur bg-white/85 border-b" style={{ borderColor: "var(--sv-border)" }}>
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Mark />
          <span className="font-semibold tracking-[-0.03em] text-[1.05rem]">Retorn</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-[0.925rem] sv-muted">
          <Link href="/mechanism" className="hover:text-black">Mechanism</Link>
          <Link href="/prototype" className="hover:text-black">Prototype</Link>
          <Link href="/governance" className="hover:text-black">Governance</Link>
          <Link href="/open-source" className="hover:text-black">Open source</Link>
        </nav>
        <Link href="/prototype" className="sv-btn sv-btn--primary">
          Explore the prototype
        </Link>
      </div>
    </header>
  );
}

export function Mark() {
  return (
    <span
      className="inline-flex items-center justify-center w-7 h-7 rounded-[8px]"
      style={{ background: "var(--sv-accent)" }}
      aria-hidden="true"
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <path
          d="M3 12.5V6.2L8 2.5l5 3.7v6.3"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M6.3 12.5V9h3.4v3.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function SvFooter() {
  return (
    <footer className="sv-footer mt-24">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-4 text-[0.9rem]">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 text-white">
            <Mark />
            <span className="font-semibold tracking-[-0.03em]">Retorn</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed">
            An open prototype exploring how tourism revenue could give housing communities in
            Barcelona the capital and the speed to act when a building comes up. Independently
            developed by Clara Gromaches, architect and systems designer for housing and land
            commons, in the context of Komma&apos;s research.
          </p>
        </div>
        <div>
          <p className="text-white font-medium mb-3">The prototype</p>
          <ul className="space-y-2">
            <li><Link href="/prototype">Guided walkthrough</Link></li>
            <li><Link href="/mechanism">Mechanism</Link></li>
            <li><Link href="/ledger">Ledger</Link></li>
            <li><Link href="/certificate">Credentials</Link></li>
            <li><Link href="/governance">Governance</Link></li>
            <li><Link href="/subscribe">Testnet subscription desk</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-medium mb-3">Open</p>
          <ul className="space-y-2">
            <li><Link href="/open-source">Architecture and source</Link></li>
            <li><a href="https://github.com/komma-systems/tourism-to-housing">Repository, MIT</a></li>
            <li><a href="https://claragromaches.com/">claragromaches.com</a></li>
            <li><a href="https://testnet.arcscan.app">Contracts on Arcscan</a></li>
            <li><a href="mailto:clara@komma.systems?subject=Retorn">clara@komma.systems</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-5 text-[0.82rem] flex flex-wrap gap-4 justify-between">
          <span>
            Experimental prototype. No real funds are accepted, no money has been raised, no
            property has been acquired, and nothing here is an offer or solicitation.
          </span>
          <span>Barcelona</span>
        </div>
      </div>
    </footer>
  );
}

export function SvSection({
  id,
  eyebrow,
  title,
  lede,
  children,
  surface = false,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lede?: string;
  children?: ReactNode;
  surface?: boolean;
}) {
  return (
    <section id={id} className={surface ? "sv-surface border-y" : ""} style={surface ? { borderColor: "var(--sv-border)" } : undefined}>
      <div className="mx-auto max-w-6xl px-6 py-20">
        {eyebrow && (
          <p className="text-[0.82rem] font-medium mb-3" style={{ color: "var(--sv-accent)" }}>
            {eyebrow}
          </p>
        )}
        {title && <h2 className="text-[2rem] md:text-[2.6rem] max-w-[22ch]">{title}</h2>}
        {lede && <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[52ch]">{lede}</p>}
        {children && <div className={title || lede ? "mt-12" : ""}>{children}</div>}
      </div>
    </section>
  );
}

export function SvStat({ figure }: { figure: Figure | null }) {
  if (!figure) return null;
  return (
    <div className="sv-card p-6">
      <p className="sv-num text-[1.9rem]">{figure.value}</p>
      <p className="sv-muted text-[0.95rem] leading-snug mt-3">{figure.label}</p>
      <p className="sv-faint text-[0.8rem] mt-4">
        {figure.url ? (
          <a className="underline underline-offset-2 hover:text-black" href={figure.url}>
            {figure.source}
          </a>
        ) : (
          figure.source
        )}
        , {figure.asof}
      </p>
    </div>
  );
}

export function SvStep({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="sv-card p-6">
      <span
        className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[0.8rem] font-medium"
        style={{ background: "var(--sv-accent-soft)", color: "var(--sv-accent)" }}
      >
        {n}
      </span>
      <h3 className="text-[1.15rem] mt-4">{title}</h3>
      <p className="sv-muted text-[0.95rem] leading-relaxed mt-2.5">{children}</p>
    </div>
  );
}
