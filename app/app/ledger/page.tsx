import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer, Section, Rule, Address } from "@/components/site";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, eurc } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Ledger · Retorn",
  description:
    "Every subscription, drawdown, attestation and repayment in the pool, read from the contracts on the Arc testnet.",
};

const KIND_LABEL: Record<string, string> = {
  subscription: "Subscription",
  drawdown: "Drawdown",
  attestation: "Attestation",
  repayment: "Repayment",
};

function date(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function Ledger() {
  const [pool, movements, commons, subscriptions] = await Promise.all([
    retorn.getPool(),
    retorn.listMovements(),
    retorn.listCommons(),
    retorn.listSubscriptions(),
  ]);

  return (
    <>
      <Header />

      <section className="mx-auto max-w-5xl px-6 pt-14 pb-8">
        <h1 className="font-serif text-[2.4rem] md:text-[3.4rem] leading-[1.06] tracking-tight">
          Ledger
        </h1>
        <div className="doc mt-6">
          <p className="wide">
            Everything the pool has done. Subscriptions in, credit drawn by cooperatives, homes
            attested by the steward, repayments at maturity. The amounts are real transactions on
            the Arc testnet and the euros are not.
          </p>
        </div>
      </section>

      <Rule />

      <Section label="Position">
        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          <Metric label="Subscribed" value={`${eurc(pool.subscribedEURC)}`} unit="EURC" />
          <Metric label="Credit extended" value={`${eurc(pool.creditExtendedEURC)}`} unit="EURC" />
          <Metric label="Homes attested" value={String(pool.attestedHomes)} unit={`${eurc(pool.attestedSqm)} m²`} />
          <Metric label="Rate" value={COUPON} unit={`coupon, ${LOAN_RATE} lent`} />
        </div>
      </Section>

      <Rule />

      <Section label="Movements">
        <table className="ledger-table">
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
                <td className="font-mono text-[0.78rem] whitespace-nowrap">{date(m.date)}</td>
                <td className="font-serif">{KIND_LABEL[m.kind]}</td>
                <td className="font-serif">
                  {m.commonsId ? (
                    <Link
                      className="underline underline-offset-2 hover:text-rust"
                      href={`/commons?id=${m.commonsId}`}
                    >
                      {m.counterparty}
                    </Link>
                  ) : (
                    m.counterparty
                  )}
                </td>
                <td className="text-[0.9rem] text-ink-soft">{m.detail}</td>
                <td className="num font-serif tnum whitespace-nowrap">
                  {m.amountEURC ? `${eurc(m.amountEURC)} EURC` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Rule />

      <Section label="Buildings" title="What the pool funded">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Neighbourhood</th>
              <th>How it is held</th>
              <th className="num">Homes</th>
              <th className="num">m²</th>
              <th className="num">Drawn</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {commons.map((c) => (
              <tr key={c.id}>
                <td className="font-serif">
                  <Link className="underline underline-offset-2 hover:text-rust" href={`/commons?id=${c.id}`}>
                    {c.name}
                  </Link>
                </td>
                <td className="text-[0.9rem] text-ink-soft max-w-[18rem]">{c.tenure}</td>
                <td className="num font-serif tnum">{c.attestedHomes || "—"}</td>
                <td className="num font-serif tnum">{c.attestedSqm ? eurc(c.attestedSqm) : "—"}</td>
                <td className="num font-serif tnum whitespace-nowrap">
                  {c.drawnEURC ? `${eurc(c.drawnEURC)}` : "—"}
                </td>
                <td className="eyebrow">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Rule />

      <Section label="Certificates" title="Who has subscribed">
        <table className="ledger-table max-w-[46rem]">
          <thead>
            <tr>
              <th>No.</th>
              <th>Operator</th>
              <th className="num">Tickets</th>
              <th className="num">Matures</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((s) => (
              <tr key={s.id}>
                <td className="font-mono text-[0.78rem]">
                  <Link className="underline underline-offset-2 hover:text-rust" href={`/certificate?id=${s.id}`}>
                    {s.id}
                  </Link>
                </td>
                <td className="font-serif">{s.operator}</td>
                <td className="num font-serif tnum">{s.tickets}</td>
                <td className="num font-mono text-[0.78rem]">{date(s.matures)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Rule />

      <Section label="Contracts">
        <ul className="space-y-3">
          {pool.contracts.map((c) => (
            <li key={c.address} className="flex flex-wrap gap-x-4 items-baseline">
              <span className="font-serif text-[1.05rem] min-w-[16rem]">{c.label}</span>
              <Address value={c.address} />
            </li>
          ))}
        </ul>
        <p className="source mt-6">
          Arc testnet, chainId 5042002. Source on{" "}
          <a href="https://github.com/komma-systems/tourism-to-housing">GitHub</a>, MIT licensed.
        </p>
      </Section>

      <Footer />
    </>
  );
}

function Metric({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="border-t-2 border-ink pt-3">
      <p className="eyebrow">{label}</p>
      <p className="stat text-[1.9rem] mt-2">{value}</p>
      {unit && <p className="source mt-1">{unit}</p>}
    </div>
  );
}
