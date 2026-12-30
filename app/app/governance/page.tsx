import type { Metadata } from "next";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, TERM_YEARS } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Governance · Retorn",
  description: "Who sets the rate, what is published openly, and what is still unresolved.",
};

const OPEN = [
  {
    n: "01",
    title: "Collective investment rules",
    body: "Whether the instrument falls outside Spanish collective investment rules. This needs Spanish counsel and it has to be settled first, because every other question is downstream of it.",
  },
  {
    n: "02",
    title: "The land registry",
    body: "Whether the resale restriction can be recorded against a title. A registry practitioner has to test it. Without it the permanence is contractual, which is weaker than it sounds.",
  },
  {
    n: "03",
    title: "Who issues",
    body: "Whether a standing issue is better hosted by an existing ethical finance cooperative. If it is, this becomes the subscription and verification layer under their issue.",
  },
  {
    n: "04",
    title: "Speed",
    body: "Whether re-assembling the documentation actually makes a community fast enough to use the two months. That can only be answered against a real notification.",
  },
];

export default async function V2Governance() {
  const pool = await retorn.getPool();

  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <h1 className="text-[2.4rem] md:text-[3.2rem] max-w-[16ch]">Governance</h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[58ch]">
            A pool that lends to housing cooperatives has to be governed by the people it lends to
            as well as the people who fund it. Saying so is easier than building it.
          </p>
        </div>
      </section>

      <SvSection
        eyebrow="The rate"
        title="A rate is a political decision wearing a number."
        lede={`In this prototype the coupon is ${COUPON} and the loan rate ${LOAN_RATE} over a ${TERM_YEARS} year term, and I set all three. In the structure as proposed, a council of administration, contributors and residents would set them. No such council exists yet.`}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sv-card p-6">
            <p className="sv-label">Set too high</p>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              Residents end up paying for the operators&apos; return through their housing costs,
              which is the thing the structure exists to prevent.
            </p>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Set too low</p>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              The pool never fills, and capital is not standing when a notification arrives. The 25
              basis points in between are the whole argument.
            </p>
          </div>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Open licence" title="What gets published.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sv-card p-6">
            <p className="font-medium">The legal layer</p>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              The agreement schema, the Catalan clauses, the property-law checks and the
              verification protocol, under an open licence. Legal templates are normally the private
              asset of whoever paid for them, which is why every group starts again with its own
              notary and why no second city has this structure.
            </p>
          </div>
          <div className="sv-card p-6">
            <p className="font-medium">The code</p>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              MIT licensed and deployed publicly on the Arc testnet, so the mechanism can be read,
              forked and run under whatever property law a city has.
            </p>
            <ul className="mt-5 space-y-2 text-[0.85rem]">
              {pool.contracts.map((c) => (
                <li key={c.address}>
                  <a className="sv-muted underline underline-offset-2 break-all" href={c.arcscanUrl}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SvSection>

      <SvSection eyebrow="Unresolved" title="What is still open.">
        <div className="grid gap-5 md:grid-cols-2">
          {OPEN.map((o) => (
            <div key={o.n} className="sv-card p-6">
              <p className="sv-num text-[0.95rem]" style={{ color: "var(--sv-accent)" }}>{o.n}</p>
              <h3 className="text-[1.15rem] mt-3">{o.title}</h3>
              <p className="sv-muted text-[0.95rem] leading-relaxed mt-2.5">{o.body}</p>
            </div>
          ))}
        </div>
      </SvSection>

      <SvSection surface eyebrow="Who built this" title="Clara Gromaches.">
        <p className="sv-muted text-[1rem] leading-relaxed max-w-[62ch]">
          An architect working on housing and land commons. I have written the viability and
          financial plans behind cooperative housing projects in Catalonia, advise rural
          municipalities on getting cooperative social housing built on land they already hold, and
          spent five years leading operations at a decentralised finance studio. Before any of that
          I spent nine years working in Costa Brava tourism, which is where the question behind this
          comes from.
        </p>
        <div className="flex flex-wrap gap-3 mt-7">
          <a className="sv-btn sv-btn--primary" href="mailto:clara@komma.systems?subject=Retorn">
            clara@komma.systems
          </a>
          <a className="sv-btn sv-btn--ghost" href="https://claragromaches.com/work/tourism-housing/">
            claragromaches.com
          </a>
        </div>
      </SvSection>

      <SvFooter />
    </div>
  );
}
