import Link from "next/link";
import type { ReactNode } from "react";
import { type Figure } from "@/lib/figures";

export const NAV = [
  { href: "/", label: "The instrument" },
  { href: "/subscribe", label: "Subscribe" },
  { href: "/ledger", label: "Ledger" },
  { href: "/governance", label: "Governance" },
];

export function TestnetBar() {
  return (
    <div className="testnet-bar">
      <div className="mx-auto max-w-5xl px-6 py-2 flex flex-wrap gap-x-6 gap-y-1 justify-between">
        <span>Prototype · Arc testnet · settled in EURC</span>
        <span className="opacity-70">No money is raised here and no building has been bought</span>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <>
      <TestnetBar />
      <header className="border-b rule">
        <div className="mx-auto max-w-5xl px-6 py-5 flex flex-wrap items-baseline justify-between gap-4">
          <Link href="/" className="font-serif text-[1.35rem] tracking-tight">
            Retorn
          </Link>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 eyebrow">
            {NAV.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t rule">
      <div className="mx-auto max-w-5xl px-6 py-10 grid gap-8 md:grid-cols-3 text-[0.85rem] text-ink-soft">
        <div>
          <p className="eyebrow mb-2">Retorn</p>
          <p className="leading-relaxed">
            A prototype for a standing pool that lets housing cooperatives in Catalonia buy
            inside the pre-emption window. Built by Clara Gromaches, a Komma pilot.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-2">Open</p>
          <ul className="space-y-1">
            <li>
              <a
                className="underline underline-offset-2 hover:text-ink"
                href="https://github.com/komma-systems/tourism-to-housing"
              >
                Source on GitHub, MIT
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-2 hover:text-ink"
                href="https://testnet.arcscan.app"
              >
                Contracts on Arcscan
              </a>
            </li>
            <li>
              <Link className="underline underline-offset-2 hover:text-ink" href="/governance">
                What is published, and what is open
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-2">Contact</p>
          <p>
            <a
              className="underline underline-offset-2 hover:text-ink"
              href="mailto:clara@komma.systems?subject=Retorn%2C%20subscription%20enquiry"
            >
              clara@komma.systems
            </a>
          </p>
          <p className="mt-3">Barcelona</p>
        </div>
      </div>
    </footer>
  );
}

export function Section({
  label,
  title,
  children,
  className = "",
}: {
  label?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-5xl px-6 py-14 ${className}`}>
      {label && <p className="eyebrow mb-3">{label}</p>}
      {title && (
        <h2 className="marker font-serif text-[2rem] md:text-[2.5rem] leading-[1.1] tracking-tight mb-7">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

/** A figure with its source underneath. Renders nothing when the figure is
 *  unverified, so an unchecked number cannot reach the page. */
export function Stat({ figure, size = "md" }: { figure: Figure | null; size?: "md" | "lg" }) {
  if (!figure) return null;
  const cls = size === "lg" ? "text-[2.75rem] md:text-[3.5rem]" : "text-[2rem] md:text-[2.25rem]";
  return (
    <div>
      <p className={`stat ${cls}`}>{figure.value}</p>
      <p className="mt-3 max-w-[22rem] leading-snug">{figure.label}</p>
      <p className="source mt-2">
        {figure.url ? (
          <a href={figure.url}>{figure.source}</a>
        ) : (
          figure.source
        )}
        , {figure.asof}
        {figure.note ? `. ${figure.note}` : ""}
      </p>
    </div>
  );
}

export function Rule() {
  return <hr className="border-0 border-t rule my-0" />;
}

export function Address({ value, label }: { value: string; label?: string }) {
  return (
    <a
      className="font-mono text-[0.78rem] underline underline-offset-2 hover:text-rust break-all"
      href={`https://testnet.arcscan.app/address/${value}`}
    >
      {label ?? `${value.slice(0, 10)}…${value.slice(-6)}`}
    </a>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}) {
  const base =
    "inline-block font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] transition-colors";
  const style =
    variant === "solid"
      ? "bg-ink text-paper hover:bg-rust"
      : "border border-ink hover:bg-paper-deep";
  return (
    <Link href={href} className={`${base} ${style}`}>
      {children}
    </Link>
  );
}
