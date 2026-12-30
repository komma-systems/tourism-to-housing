import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, eurc } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Ledger · Retorn",
  description: "Every subscription, drawdown and attestation, read from the contracts on Arc.",
};

const KIND_LABEL: Record<string, string> = {
  subscription: "Subscription",
  drawdown: "Drawdown",
  attestation: "Attestation",
  repayment: "Repayment",
};

function date(iso: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default async function V2Ledger() {
  const [pool, movements, commons, subscriptions] = await Promise.all([
    retorn.getPool(),
    retorn.listMovements(),
    retorn.listCommons(),
    retorn.listSubscriptions(),
  ]);

  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <h1 className="text-[2.4rem] md:text-[3.2rem]">Ledger</h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[58ch]">
            Subscriptions in, credit drawn by cooperatives, homes attested by a steward. The
            amounts are real transactions on the Arc testnet and the euros are not.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-12">
            <Metric label="Subscribed" value={eurc(pool.subscribedEURC)} sub="EURC" />
            <Metric label="Credit extended" value={eurc(pool.creditExtendedEURC)} sub="EURC" />
            <Metric label="Homes attested" value={String(pool.attestedHomes)} sub={`${eurc(pool.attestedSqm)} m²`} />
            <Metric label="Rate" value={COUPON} sub={`coupon, ${LOAN_RATE} lent`} />
          </div>
        </div>
      </section>

      <SvSection eyebrow="Movements" title="Everything the pool has done.">
        <div className="sv-card p-7">
          <table className="sv-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Counterparty</th>
                <th>Detail</th>
                <th className="num">Amount</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.id}>
                  <td className="sv-muted whitespace-nowrap">{date(m.date)}</td>
                  <td className="font-medium">{KIND_LABEL[m.kind]}</td>
                  <td className="sv-muted">{m.counterparty}</td>
                  <td className="sv-faint">{m.detail}</td>
                  <td className="num sv-num whitespace-nowrap">
                    {m.amountEURC ? eurc(m.amountEURC) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Buildings" title="What the pool funded.">
        <div className="grid gap-5 md:grid-cols-3">
          {commons.map((c) => (
            <div key={c.id} className="sv-card p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[1.2rem]">{c.name}</h3>
                <span className="sv-pill text-[0.72rem]">{c.status}</span>
              </div>
              <p className="sv-muted text-[0.9rem] mt-3 leading-relaxed">{c.tenure}</p>
              <div className="flex gap-8 mt-5">
                <div>
                  <p className="sv-num text-[1.5rem]">{c.attestedHomes || "—"}</p>
                  <p className="sv-faint text-[0.78rem]">homes</p>
                </div>
                <div>
                  <p className="sv-num text-[1.5rem]">{c.attestedSqm ? eurc(c.attestedSqm) : "—"}</p>
                  <p className="sv-faint text-[0.78rem]">m²</p>
                </div>
                <div>
                  <p className="sv-num text-[1.5rem]">{c.drawnEURC ? eurc(c.drawnEURC) : "—"}</p>
                  <p className="sv-faint text-[0.78rem]">EURC drawn</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SvSection>

      <SvSection eyebrow="Certificates" title="Who has subscribed.">
        <div className="sv-card p-7">
          <table className="sv-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Operator</th>
                <th className="num">Tickets</th>
                <th className="num">Matures</th>
                <th className="num"></th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((s) => (
                <tr key={s.id}>
                  <td className="sv-num">{s.id}</td>
                  <td className="sv-muted">{s.operator}</td>
                  <td className="num sv-num">{s.tickets}</td>
                  <td className="num sv-muted">{date(s.matures)}</td>
                  <td className="num">
                    <Link
                      className="underline underline-offset-2"
                      style={{ color: "var(--sv-accent)" }}
                      href={`/v2/certificate?id=${s.id}`}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="grid gap-2 mt-8">
          {pool.contracts.map((c) => (
            <li key={c.address} className="flex flex-wrap gap-x-4 items-baseline text-[0.9rem]">
              <span className="font-medium min-w-[14rem]">{c.label}</span>
              <a className="sv-muted underline underline-offset-2 break-all" href={c.arcscanUrl}>
                {c.address}
              </a>
            </li>
          ))}
        </ul>
      </SvSection>

      <SvFooter />
    </div>
  );
}

function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="sv-card p-5">
      <p className="sv-label">{label}</p>
      <p className="sv-num text-[1.75rem] mt-2">{value}</p>
      {sub && <p className="sv-faint text-[0.8rem]">{sub}</p>}
    </div>
  );
}
