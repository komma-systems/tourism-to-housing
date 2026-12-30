import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection, SvStat, SvStep } from "@/components/sv";
import { figure } from "@/lib/figures";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, PACKS, TERM_YEARS, TICKET_EURC, eurc, ticketsToEURC } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Retorn · capital that is already there when a building comes up",
  description:
    "Accommodation businesses in Catalonia subscribe to a standing pool. A housing cooperative draws on it to buy inside the two-month pre-emption window.",
};

export default async function V2Home() {
  const pool = await retorn.getPool();

  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24">
          <span className="sv-pill">
            <span className="sv-dot" />
            Prototype live on the Arc testnet
          </span>

          <h1 className="text-[2.75rem] md:text-[4.25rem] mt-7 max-w-[17ch]">
            Capital that is already there when a building comes up.
          </h1>

          <p className="sv-muted text-[1.15rem] leading-relaxed mt-7 max-w-[58ch]">
            When a building in Barcelona is sold, a housing cooperative has two months to buy it at
            the price in the deed. Retorn is the pool that is standing ready on day one, subscribed
            by the tourism businesses that operate in the same streets.
          </p>

          <div className="flex flex-wrap gap-3 mt-9">
            <Link href="/v2/subscribe" className="sv-btn sv-btn--accent">
              Subscribe from {eurc(ticketsToEURC(5))} EURC
            </Link>
            <Link href="/v2/ledger" className="sv-btn sv-btn--ghost">
              See the ledger
            </Link>
          </div>

          <dl className="grid gap-6 sm:grid-cols-3 mt-16 max-w-3xl">
            <div>
              <dt className="sv-label">Coupon</dt>
              <dd className="sv-num text-[2.1rem] mt-1.5">{COUPON}</dd>
              <p className="sv-faint text-[0.85rem]">paid to the subscriber, a year</p>
            </div>
            <div>
              <dt className="sv-label">Term</dt>
              <dd className="sv-num text-[2.1rem] mt-1.5">{TERM_YEARS} years</dd>
              <p className="sv-faint text-[0.85rem]">principal returned at maturity</p>
            </div>
            <div>
              <dt className="sv-label">Ticket</dt>
              <dd className="sv-num text-[2.1rem] mt-1.5">{eurc(TICKET_EURC)}</dd>
              <p className="sv-faint text-[0.85rem]">EURC, buy as many as you want</p>
            </div>
          </dl>
        </div>
      </section>

      <SvSection
        surface
        eyebrow="The gap"
        title="A city with 20 million euros to buy buildings, in a market moving 10 billion."
        lede="Barcelona's whole pre-emption budget for the year buys a handful of buildings. Everything else that comes up is bought by whoever moves fastest, which is usually a fund."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <SvStat figure={figure("preemptionFund")} />
          <SvStat figure={figure("housingBudget")} />
          <SvStat figure={figure("tourismSpend")} />
        </div>
      </SvSection>

      <SvSection
        id="how"
        eyebrow="How it works"
        title="Four steps, and the money is in place before step three."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <SvStep n="1" title="Operators subscribe">
            An accommodation business buys tickets of {eurc(TICKET_EURC)} EURC. The money sits in
            the pool and earns {COUPON} a year.
          </SvStep>
          <SvStep n="2" title="The pool stands ready">
            Capital is in place before a particular building comes up. A pool assembled after the
            notification arrives is already too late.
          </SvStep>
          <SvStep n="3" title="A cooperative draws on it">
            A sale triggers the right of pre-emption, the cooperative borrows at {LOAN_RATE} and
            buys inside the two months.
          </SvStep>
          <SvStep n="4" title="Delivery is attested">
            An independent steward records the homes delivered, and the subscriber&apos;s
            certificate carries the count.
          </SvStep>
        </div>
        <p className="sv-muted text-[0.95rem] mt-8 max-w-[62ch]">
          The {LOAN_RATE} a cooperative pays and the {COUPON} a subscriber receives differ by 25
          basis points. That difference is the first-loss buffer, which is how the return is funded
          by the structure and never out of what residents pay.
        </p>
      </SvSection>

      <SvSection
        id="rate"
        surface
        eyebrow="The rate"
        title="Above every comparable cooperative instrument in Catalonia."
        lede="Catalan households already lend to cooperative housing at these sizes, and they fill an issue in under an hour. Retorn asks a different payer, at a size a household cannot reach."
      >
        <div className="sv-card p-7 max-w-3xl">
          <table className="sv-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Entry</th>
                <th className="num">Coupon</th>
                <th className="num">Term</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="sv-muted">Coop57 participatory bonds</td>
                <td className="sv-muted">1,000 euros</td>
                <td className="num sv-muted">2.00%</td>
                <td className="num sv-muted">to 2029</td>
              </tr>
              <tr>
                <td className="sv-muted">La Borda, 2017 issue</td>
                <td className="sv-muted">1,000 euros</td>
                <td className="num sv-muted">1.75%</td>
                <td className="num sv-muted">3 years</td>
              </tr>
              <tr>
                <td className="font-medium">Retorn, this series</td>
                <td className="font-medium">{eurc(TICKET_EURC)} EURC</td>
                <td className="num font-medium" style={{ color: "var(--sv-accent)" }}>
                  {COUPON}
                </td>
                <td className="num font-medium">{TERM_YEARS} years</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="sv-faint text-[0.82rem] mt-4">
          Sources: Coop57 issue documentation, and La Borda&apos;s 2017 issue dossier via the
          Diputació de Barcelona.
        </p>
      </SvSection>

      <SvSection eyebrow="Packs" title="Pick a size.">
        <div className="grid gap-5 md:grid-cols-3">
          {PACKS.map((p) => (
            <div key={p.id} className="sv-card p-6 flex flex-col">
              <p className="sv-label">{p.audience}</p>
              <p className="sv-num text-[2.4rem] mt-3">{eurc(ticketsToEURC(p.tickets))}</p>
              <p className="sv-faint text-[0.85rem]">EURC, {p.tickets} tickets</p>
              <p className="sv-muted text-[0.95rem] mt-5">
                {COUPON} a year over {TERM_YEARS} years, principal returned at maturity.
              </p>
              <Link href="/v2/subscribe" className="sv-btn sv-btn--ghost mt-6">
                Subscribe
              </Link>
            </div>
          ))}
        </div>
        <p className="sv-muted text-[0.95rem] mt-6">
          Any number of tickets from five upwards, with no ceiling. The coupon is the same at every
          size, because the return has to come out of what a housing cooperative can carry.
        </p>
      </SvSection>

      <SvSection surface eyebrow="Status" title="What is actually built.">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="sv-card p-6">
            <p className="sv-num text-[1.9rem]">{pool.subscriberCount}</p>
            <p className="sv-muted text-[0.95rem] mt-2">test subscriptions on the Arc testnet</p>
          </div>
          <div className="sv-card p-6">
            <p className="sv-num text-[1.9rem]">{pool.attestedHomes}</p>
            <p className="sv-muted text-[0.95rem] mt-2">homes attested by a steward, on testnet</p>
          </div>
          <div className="sv-card p-6">
            <p className="sv-num text-[1.9rem]">{pool.contracts.length}</p>
            <p className="sv-muted text-[0.95rem] mt-2">contracts deployed, MIT licensed, public</p>
          </div>
        </div>
        <p className="sv-muted text-[0.95rem] leading-relaxed mt-8 max-w-[62ch]">
          No production users, no money raised, no building bought. Whether the instrument sits
          outside Spanish collective investment rules is a question for counsel, and testing it is
          the first piece of work in the year ahead. Until that is settled this desk takes no real
          money.
        </p>
      </SvSection>

      <SvFooter />
    </div>
  );
}
