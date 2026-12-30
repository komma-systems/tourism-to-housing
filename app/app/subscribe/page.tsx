import type { Metadata } from "next";
import { Header, Footer, Section, Rule, ButtonLink } from "@/components/site";
import { SubscribeDesk } from "@/components/subscribe-desk";
import { figure } from "@/lib/figures";
import { COUPON, LOAN_RATE, TERM_YEARS, TICKET_EURC, eurc, SERIES } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Subscribe · Retorn",
  description:
    "Accommodation businesses in Catalonia subscribe to a standing pool that lets housing cooperatives buy inside the pre-emption window.",
};

export default function Subscribe() {
  const coop57 = figure("coop57Terms");
  const laborda = figure("labordaIssue");

  return (
    <>
      <Header />

      <section className="mx-auto max-w-5xl px-6 pt-14 pb-8">
        <p className="eyebrow">Series {SERIES.ref} · {SERIES.jurisdiction}</p>
        <h1 className="font-serif text-[2.4rem] md:text-[3.4rem] leading-[1.06] tracking-tight mt-4 max-w-[20ch]">
          Subscribe
        </h1>
        <div className="doc mt-6">
          <p className="wide text-[1.1rem]">
            For accommodation businesses operating in Catalonia. You buy tickets into a pool that
            lends to housing cooperatives acquiring buildings under the right of pre-emption. You
            are paid {COUPON} a year over {TERM_YEARS} years, you get your principal back at
            maturity, and you get a public certificate recording the homes your subscription
            funded.
          </p>
        </div>
      </section>

      <Rule />

      <Section label="The packs">
        <SubscribeDesk />
        <p className="source mt-8 max-w-[34rem]">
          The coupon is the same at every size. A larger subscription does not buy a better rate,
          because the return has to come out of what a housing cooperative can actually carry. The
          custom option works at both ends, so a six-room guesthouse can start at five tickets and
          an operator distributing millions a year can subscribe above the largest pack.
        </p>
      </Section>

      <Rule />

      <Section label="Against the comparable instruments" title="What the rate means">
        <table className="ledger-table max-w-[42rem]">
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Entry</th>
              <th className="num">Coupon</th>
              <th className="num">Term</th>
            </tr>
          </thead>
          <tbody className="font-serif">
            <tr>
              <td>Coop57 participatory bonds</td>
              <td className="tnum">1,000 euros</td>
              <td className="num tnum">2.00%</td>
              <td className="num">to 2029</td>
            </tr>
            <tr>
              <td>La Borda, 2017 issue</td>
              <td className="tnum">1,000 euros</td>
              <td className="num tnum">1.75%</td>
              <td className="num">3 years</td>
            </tr>
            <tr className="font-semibold">
              <td>Retorn, this series</td>
              <td className="tnum">{eurc(TICKET_EURC)} EURC</td>
              <td className="num tnum">{COUPON}</td>
              <td className="num">{TERM_YEARS} years</td>
            </tr>
          </tbody>
        </table>
        <div className="doc mt-8">
          <p className="wide">
            Those two issues were subscribed by households putting in a thousand euros at a time,
            and both filled. Retorn pays above either of them and asks a different payer for it.
            The businesses that benefit most from visitors are the ones with the least exposure to
            what visitors do to rents, and they can carry a five-year term at a size a household
            cannot.
          </p>
        </div>
        <div className="source mt-6 space-y-1 max-w-[34rem]">
          {coop57 && (
            <p>
              Coop57 terms: <a href={coop57.url}>{coop57.source}</a>, {coop57.asof}.
            </p>
          )}
          {laborda && (
            <p>
              La Borda: <a href={laborda.url}>{laborda.source}</a>, {laborda.asof}. {laborda.note}
            </p>
          )}
        </div>
      </Section>

      <Rule />

      <Section label="Terms" title="What you are buying">
        <div className="doc grid md:grid-cols-2 gap-x-12">
          <div>
            <p>
              You are lending to a pool. You do not buy property and you acquire no interest in any
              home. Residents hold a right of use they cannot sell on, which is the point of the
              structure.
            </p>
            <p>
              The pool lends to cooperatives at {LOAN_RATE} and pays subscribers {COUPON}. The 25
              basis points between the two are the first-loss buffer. Your capital is at risk if a
              cooperative does not repay, and that buffer, together with the pool&apos;s first-loss
              position, is the only protection on offer today.
            </p>
          </div>
          <div>
            <p>
              Whether this instrument falls outside Spanish collective investment rules is a
              question for counsel, and testing it is the first piece of work in the year ahead.
              Whether the resale restriction can be recorded against a title at the land registry
              is the second.
            </p>
            <p>
              Until both are settled, this desk runs on a testnet and accepts no real money. If you
              operate an accommodation business and want to be part of the first real series, the
              useful thing now is a conversation.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="inline-block font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-ink text-paper hover:bg-rust"
            href="mailto:clara@komma.systems?subject=Retorn%2C%20first%20series"
          >
            Talk about the first series
          </a>
          <ButtonLink href="/governance" variant="outline">
            Who sets the rate
          </ButtonLink>
        </div>
      </Section>

      <Footer />
    </>
  );
}
