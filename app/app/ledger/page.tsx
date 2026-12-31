import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { retorn } from "@/lib/retorn";
import { eurc } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Ledger · Retorn",
  description:
    "Committed capital, allocated capital and attested outcomes, kept apart and tagged by where each record comes from.",
};

const KIND_LABEL: Record<string, string> = {
  subscription: "Commitment",
  drawdown: "Allocation",
  attestation: "Attestation",
  repayment: "Repayment",
};

function date(iso: string): string {
  if (!iso) return "not dated";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default async function LedgerPage() {
  const [pool, movements, commons, subscriptions] = await Promise.all([
    retorn.getPool(),
    retorn.listMovements(),
    retorn.listCommons(),
    retorn.listSubscriptions(),
  ]);

  // The site serves the mock adapter until `live` says otherwise, and the page
  // has to say which it is rather than letting a reviewer assume.
  const env = pool.live ? "Arc testnet" : "Fixed demo data";
  const envNote = pool.live
    ? "These figures are read from the contracts on the Arc testnet, with a test token. They are not real money."
    : "Every record on this page is fixed demo data held in the repository. Nothing here was read from a chain, no operator is real, no building is real, and the amounts are illustrative. The adapter that reads the same shapes from the Arc testnet is written and can be switched on in one line.";

  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <h1 className="text-[2.4rem] md:text-[3.2rem]">Ledger</h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[60ch]">
            Transparency is worth something only if the categories are kept apart. Capital committed
            is a promise. Capital allocated is a decision. An attested outcome is somebody
            independent saying they saw evidence. Totals from different environments are never added
            together on this page.
          </p>

          <div
            className="sv-card p-5 mt-8 max-w-3xl"
            style={{ borderColor: "#8a6a00", background: "rgb(138 106 0 / 0.05)" }}
          >
            <p className="sv-label" style={{ color: "#8a6a00" }}>
              Provenance · {env}
            </p>
            <p className="sv-muted text-[0.93rem] leading-relaxed mt-2">{envNote}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            <Metric
              label="Capital committed"
              value={eurc(pool.subscribedEURC)}
              sub={`EURC · ${env.toLowerCase()}`}
            />
            <Metric
              label="Capital allocated"
              value={eurc(pool.creditExtendedEURC)}
              sub={`EURC · ${env.toLowerCase()}`}
            />
            <Metric
              label="Acquisition cases"
              value={String(commons.length)}
              sub={`${commons.filter((c) => c.status === "Registered").length} with a window open`}
            />
            <Metric
              label="Outcomes attested"
              value={String(pool.attestedHomes)}
              sub={`homes, ${eurc(pool.attestedSqm)} m² · ${env.toLowerCase()}`}
            />
          </div>

          <p className="sv-faint text-[0.82rem] mt-5 max-w-[62ch] leading-relaxed">
            Real-world pilot: nothing. No money has been raised, no building has been bought and no
            home has been secured. An attestation records that a steward said something at a
            particular time, which is not the same as independent verification of an event in the
            world.
          </p>
        </div>
      </section>

      <SvSection eyebrow="Movements" title="Everything the pool has done.">
        <div className="sv-card p-7 overflow-x-auto">
          <table className="sv-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Counterparty</th>
                <th>Detail</th>
                <th className="num">Amount</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.id}>
                  <td className="sv-muted whitespace-nowrap">{date(m.date)}</td>
                  <td className="font-medium">{KIND_LABEL[m.kind] ?? m.kind}</td>
                  <td className="sv-muted">{m.counterparty}</td>
                  <td className="sv-faint">{m.detail}</td>
                  <td className="num sv-num whitespace-nowrap">
                    {m.amountEURC ? eurc(m.amountEURC) : "not applicable"}
                  </td>
                  <td className="sv-faint whitespace-nowrap">
                    {m.txHash && pool.live ? (
                      <a
                        className="underline underline-offset-2"
                        href={`https://testnet.arcscan.app/tx/${m.txHash}`}
                      >
                        Arc testnet
                      </a>
                    ) : (
                      env
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sv-faint text-[0.82rem] mt-4">
          Transaction links appear only where a record genuinely has a transaction behind it. No
          hash is shown for a record that does not have one.
        </p>
      </SvSection>

      <SvSection surface eyebrow="Cases" title="Buildings in the demo sequence.">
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
                  <p className="sv-num text-[1.5rem]">{c.attestedHomes || "none"}</p>
                  <p className="sv-faint text-[0.78rem]">homes attested</p>
                </div>
                <div>
                  <p className="sv-num text-[1.5rem]">{c.attestedSqm ? eurc(c.attestedSqm) : "none"}</p>
                  <p className="sv-faint text-[0.78rem]">m²</p>
                </div>
                <div>
                  <p className="sv-num text-[1.5rem]">{c.drawnEURC ? eurc(c.drawnEURC) : "none"}</p>
                  <p className="sv-faint text-[0.78rem]">allocated</p>
                </div>
              </div>
              <Link className="sv-btn sv-btn--ghost mt-5" href={`/commons?id=${c.id}`}>
                Open the case
              </Link>
            </div>
          ))}
        </div>
        <p className="sv-faint text-[0.82rem] mt-5 max-w-[62ch] leading-relaxed">
          Buildings are named at neighbourhood level and no cooperative is identified, because none
          has agreed to be. No addresses, households or documents appear anywhere on this site.
        </p>
      </SvSection>

      <SvSection eyebrow="Credentials" title="Who holds what.">
        <div className="sv-card p-7 overflow-x-auto">
          <table className="sv-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Holder</th>
                <th className="num">Tickets</th>
                <th className="num">Matures</th>
                <th>Kind</th>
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
                  <td className="sv-muted">
                    {s.fundedCommons.length > 0 ? "Capital committed, outcomes attested" : "Capital committed"}
                  </td>
                  <td className="num">
                    <Link
                      className="underline underline-offset-2"
                      style={{ color: "var(--sv-accent)" }}
                      href={`/certificate?id=${s.id}`}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Contracts" title="Deployed on the Arc testnet.">
        <ul className="grid gap-2">
          {pool.contracts.map((c) => (
            <li key={c.address} className="flex flex-wrap gap-x-4 items-baseline text-[0.9rem]">
              <span className="font-medium min-w-[14rem]">{c.label}</span>
              <a className="sv-muted underline underline-offset-2 break-all" href={c.arcscanUrl}>
                {c.address}
              </a>
            </li>
          ))}
        </ul>
        <Link className="sv-btn sv-btn--ghost mt-6" href="/open-source">
          Every module, with its limits
        </Link>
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
