"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Commons, Subscription } from "@/lib/retorn";
import { COUPON, TERM_YEARS, TICKET_EURC, annualCoupon, eurc, ticketsToEURC, SERIES } from "@/lib/terms";
import { Mark } from "@/components/sv";

function date(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function SvCertificate({
  subscriptions,
  commons,
}: {
  subscriptions: Subscription[];
  commons: Commons[];
}) {
  const params = useSearchParams();
  const id = params.get("id") ?? subscriptions[0]?.id;
  const s = subscriptions.find((x) => x.id === id);

  if (!s) {
    return (
      <p className="sv-muted">
        No certificate with that number.{" "}
        <Link className="underline underline-offset-2" href="/v2/ledger">
          See the ledger
        </Link>
        .
      </p>
    );
  }

  const funded = commons.filter((c) => s.fundedCommons.includes(c.id));
  const homes = funded.reduce((n, c) => n + c.attestedHomes, 0);
  const sqm = funded.reduce((n, c) => n + c.attestedSqm, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem] items-start">
      <div className="sv-card p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-5 pb-7 border-b" style={{ borderColor: "var(--sv-border)" }}>
          <div className="flex items-center gap-3">
            <Mark />
            <div>
              <p className="sv-label">Subscription certificate</p>
              <p className="sv-num text-[1.6rem] leading-tight">No. {s.id}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="sv-label">Series</p>
            <p className="font-medium mt-1">{SERIES.ref}</p>
          </div>
        </div>

        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 mt-8">
          <Field label="Operator" value={s.operator} />
          <Field
            label="On chain"
            value={s.ensName ?? `${s.operatorAddress.slice(0, 10)}…${s.operatorAddress.slice(-6)}`}
          />
          <Field label="Subscribed" value={`${s.tickets} tickets, ${eurc(ticketsToEURC(s.tickets))} EURC`} />
          <Field label="Ticket" value={`${eurc(TICKET_EURC)} EURC`} />
          <Field label="Date of subscription" value={date(s.subscribed)} />
          <Field label="Maturity" value={date(s.matures)} />
          <Field label="Coupon" value={`${COUPON}, ${eurc(annualCoupon(s.tickets))} EURC a year`} />
          <Field label="Term" value={`${TERM_YEARS} years`} />
        </dl>

        <div className="mt-9 pt-7 border-t" style={{ borderColor: "var(--sv-border)" }}>
          <p className="sv-label mb-4">Housing funded by this subscription</p>
          {funded.length === 0 ? (
            <p className="sv-muted">Nothing drawn against this subscription yet. The pool is standing ready.</p>
          ) : (
            <>
              <div className="grid gap-3">
                {funded.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-baseline justify-between gap-3 rounded-[10px] px-4 py-3"
                    style={{ background: "var(--sv-surface)" }}
                  >
                    <span className="font-medium">{c.name}</span>
                    <span className="sv-muted text-[0.9rem]">
                      {c.attestedHomes} homes, {eurc(c.attestedSqm)} m², attested
                    </span>
                  </div>
                ))}
              </div>
              <p className="sv-num text-[1.5rem] mt-6">
                {homes} homes, {eurc(sqm)} m² held permanently out of the market
              </p>
            </>
          )}
        </div>

        <p className="sv-faint text-[0.82rem] leading-relaxed mt-8">
          This certificate records a subscription to the pool. It is non-transferable and cannot be
          sold, pledged or used as a claim on any building. Residents of the housing listed above
          hold a right of use they cannot sell on.
        </p>
      </div>

      <aside className="sv-card p-6 no-print">
        <p className="sv-label">Verify</p>
        <p className="sv-muted text-[0.9rem] leading-relaxed mt-3">
          Every figure on this certificate is readable from the contracts on the Arc testnet.
          Anyone can check it, which is the point.
        </p>
        <a className="sv-btn sv-btn--ghost w-full mt-5" href="https://testnet.arcscan.app">
          Open Arcscan
        </a>
        <button className="sv-btn sv-btn--primary w-full mt-3" onClick={() => window.print()}>
          Print certificate
        </button>
        <Link className="sv-btn sv-btn--ghost w-full mt-3" href="/v2/ledger">
          All certificates
        </Link>
      </aside>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="sv-label">{label}</dt>
      <dd className="font-medium mt-1.5">{value}</dd>
    </div>
  );
}
