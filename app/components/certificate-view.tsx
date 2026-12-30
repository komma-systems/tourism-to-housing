"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Commons, Subscription } from "@/lib/retorn";
import { COUPON, TERM_YEARS, TICKET_EURC, annualCoupon, eurc, ticketsToEURC, SERIES } from "@/lib/terms";

function date(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function CertificateView({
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
      <div className="doc">
        <p>No certificate with that number. The ones issued on the testnet are listed on the ledger.</p>
        <p>
          <Link className="underline underline-offset-2" href="/ledger">
            Go to the ledger
          </Link>
        </p>
      </div>
    );
  }

  const funded = commons.filter((c) => s.fundedCommons.includes(c.id));
  const homes = funded.reduce((n, c) => n + c.attestedHomes, 0);
  const sqm = funded.reduce((n, c) => n + c.attestedSqm, 0);

  return (
    <div>
      <div className="certificate p-8 md:p-12 max-w-[46rem]">
        <div className="flex flex-wrap justify-between items-baseline gap-4 border-b border-ink pb-5">
          <div>
            <p className="eyebrow">Subscription certificate</p>
            <p className="font-serif text-[2.2rem] leading-none mt-2 tnum">No. {s.id}</p>
          </div>
          <div className="text-right">
            <p className="eyebrow">Series</p>
            <p className="font-serif text-[1.05rem] mt-1">{SERIES.ref}</p>
          </div>
        </div>

        <dl className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          <Field label="Operator" value={s.operator} />
          <Field label="On chain" value={s.ensName ?? `${s.operatorAddress.slice(0, 10)}…${s.operatorAddress.slice(-6)}`} mono />
          <Field label="Subscribed" value={`${s.tickets} tickets, ${eurc(ticketsToEURC(s.tickets))} EURC`} />
          <Field label="Ticket" value={`${eurc(TICKET_EURC)} EURC`} />
          <Field label="Date of subscription" value={date(s.subscribed)} />
          <Field label="Maturity" value={date(s.matures)} />
          <Field label="Coupon" value={`${COUPON} a year, ${eurc(annualCoupon(s.tickets))} EURC`} />
          <Field label="Term" value={`${TERM_YEARS} years`} />
        </dl>

        <div className="mt-8 border-t border-rule pt-6">
          <p className="eyebrow mb-3">Housing funded by this subscription</p>
          {funded.length === 0 ? (
            <p className="doc">
              <span>Nothing drawn against this subscription yet. The pool is standing ready.</span>
            </p>
          ) : (
            <ul className="space-y-3">
              {funded.map((c) => (
                <li key={c.id} className="flex flex-wrap gap-x-4 items-baseline">
                  <Link
                    className="font-serif text-[1.15rem] underline underline-offset-2 hover:text-rust"
                    href={`/commons?id=${c.id}`}
                  >
                    {c.name}
                  </Link>
                  <span className="source">
                    {c.attestedHomes} homes, {eurc(c.attestedSqm)} m², attested by {c.stewardName.toLowerCase()}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {funded.length > 0 && (
            <p className="font-serif text-[1.3rem] mt-5 tnum">
              {homes} homes, {eurc(sqm)} m² held permanently out of the market
            </p>
          )}
        </div>

        <p className="source mt-8 border-t border-rule pt-5">
          This certificate records a subscription to the pool. It is non-transferable and cannot be
          sold, pledged or used as a claim on any building. Residents of the housing listed above
          hold a right of use they cannot sell on.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 items-center no-print">
        <button
          onClick={() => window.print()}
          className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] border border-ink hover:bg-paper-deep"
        >
          Print this certificate
        </button>
        <span className="source">
          Testnet certificate, issued to demonstrate the mechanism.{" "}
          <Link className="underline underline-offset-2" href="/ledger">
            All certificates
          </Link>
        </span>
      </div>
    </div>
  );
}

function Field({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="border-b border-rule pb-3">
      <dt className="eyebrow">{label}</dt>
      <dd className={`mt-1.5 ${mono ? "font-mono text-[0.82rem] break-all" : "font-serif text-[1.05rem]"}`}>
        {value}
      </dd>
    </div>
  );
}
