import type { Metadata } from "next";
import { Header, Footer, Section, Rule, Address } from "@/components/site";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, TERM_YEARS } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Governance · Retorn",
  description:
    "Who sets the rate, what is published under an open licence, and the questions that are still open.",
};

export default async function Governance() {
  const pool = await retorn.getPool();

  return (
    <>
      <Header />

      <section className="mx-auto max-w-5xl px-6 pt-14 pb-8">
        <h1 className="font-serif text-[2.4rem] md:text-[3.4rem] leading-[1.06] tracking-tight">
          Governance
        </h1>
        <div className="doc mt-6">
          <p className="wide">
            Who decides the rate, what gets published, and what nobody has answered yet. A pool
            that lends to housing cooperatives has to be governed by the people it lends to as well
            as the people who fund it, and saying so is easier than building it.
          </p>
        </div>
      </section>

      <Rule />

      <Section label="The rate" title="Who sets it">
        <div className="doc">
          <p className="wide">
            In this prototype the coupon is {COUPON} and the loan rate {LOAN_RATE}, over a{" "}
            {TERM_YEARS} year term, and I set all three. In the structure as proposed, a council of
            administration, contributors and residents would set them. No such council exists. The
            work of convening it, meeting at existing cooperatives, and publishing what comes out of
            those meetings, is the part that decides whether this is a financial product or a piece
            of shared infrastructure.
          </p>
          <p className="wide">
            A rate is a political decision wearing a number. Set it too high and residents pay for
            the operators&apos; return. Set it too low and the pool never fills. The 25 basis points
            between what a cooperative pays and what a subscriber receives are the whole argument,
            and a council of people with something at stake should be the ones arguing about it.
          </p>
        </div>
      </Section>

      <Rule />

      <Section label="Open licence" title="What gets published">
        <div className="doc grid md:grid-cols-2 gap-x-12">
          <div>
            <p>
              The agreement schema, the Catalan clauses, the property-law checks and the
              verification protocol, all under an open licence. Legal templates are normally the
              private asset of whoever paid for them, which is why every group starts again with its
              own notary, and why no second city has this structure.
            </p>
          </div>
          <div>
            <p>
              The code is already open. Contracts are MIT licensed and deployed publicly on the Arc
              testnet, so the mechanism can be read, forked and run by anyone, under whatever
              property law they have.
            </p>
          </div>
        </div>
        <ul className="mt-9 space-y-3">
          {pool.contracts.map((c) => (
            <li key={c.address} className="flex flex-wrap gap-x-4 items-baseline">
              <span className="font-serif text-[1.05rem] min-w-[16rem]">{c.label}</span>
              <Address value={c.address} />
            </li>
          ))}
        </ul>
        <p className="source mt-5">
          <a href="https://github.com/komma-systems/tourism-to-housing">
            github.com/komma-systems/tourism-to-housing
          </a>
        </p>
      </Section>

      <Rule />

      <Section label="Unresolved" title="What is still open">
        <ol className="doc space-y-6 list-none max-w-[38rem]">
          <Open n="One">
            Whether the instrument falls outside Spanish collective investment rules. This needs
            Spanish counsel and it is the first thing that has to be settled, because every other
            question is downstream of it.
          </Open>
          <Open n="Two">
            Whether the resale restriction can be recorded against a title at the land registry. A
            registry practitioner has to test it. Without it the permanence is contractual, which
            is weaker than it sounds.
          </Open>
          <Open n="Three">
            Whether a standing issue is better hosted by an existing ethical finance cooperative. If
            it is, this becomes the subscription and verification layer under their issue, and the
            pool contract stops being the instrument.
          </Open>
          <Open n="Four">
            Whether re-assembling the documentation actually makes a community fast enough to use
            the two months. That question can only be answered against a real notification, with
            people who have received one.
          </Open>
        </ol>
      </Section>

      <Rule />

      <Section label="Who built this">
        <div className="doc">
          <p className="wide">
            Clara Gromaches, an architect working on housing and land commons. I have written the
            viability and financial plans behind cooperative housing projects in Catalonia, advise
            rural municipalities on getting cooperative social housing built on land they already
            hold, and spent five years leading operations at a decentralised finance studio. Before
            any of that I spent nine years working in Costa Brava tourism, which is where the
            question behind this comes from.
          </p>
          <p className="wide">
            Retorn is a Komma pilot. The prototype was built at ETHGlobal Mumbai in November 2026
            and has been rebuilt since as a subscription desk.
          </p>
        </div>
        <p className="source mt-6">
          <a href="mailto:clara@komma.systems?subject=Retorn">clara@komma.systems</a> ·{" "}
          <a href="https://claragromaches.com/work/tourism-housing/">claragromaches.com</a>
        </p>
      </Section>

      <Footer />
    </>
  );
}

function Open({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <li>
      <p className="eyebrow mb-2">{n}</p>
      <p>{children}</p>
    </li>
  );
}
