import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { FlowDiagram } from "@/components/flow-diagram";
import { figure } from "@/lib/figures";
import {
  COUPON,
  LOAN_RATE,
  PACKS,
  SERIES,
  TERM_YEARS,
  TICKET_EURC,
  CUSTOM_MIN_TICKETS,
  annualCoupon,
  eurc,
  ticketsToEURC,
} from "@/lib/terms";

export const metadata: Metadata = {
  title: "Mechanism · Retorn",
  description:
    "The five stages of the proposed mechanism, who holds each decision, what the software records, and the illustrative financing terms used in the prototype.",
};

const STAGES = [
  {
    n: "1",
    title: "Commit capital",
    actor: "Tourism operator, with a licensed issuer",
    decides: "The operator decides whether to commit. The issuer decides who may be offered it.",
    records:
      "A commitment record and a capital-committed credential. Neither says anything about homes.",
    body: "In the proposed real-world model the instrument is issued in euros by an entity authorised to issue it, following the participatory financing route Catalan cooperatives already use. The prototype does not issue anything and takes no money.",
  },
  {
    n: "2",
    title: "Keep capital ready",
    actor: "The pool, under pre-agreed rules",
    decides: "Nobody decides anything here, which is the point. The rules are agreed in advance.",
    records: "Committed capital, allocated capital, and the difference between them.",
    body: "Capital has to be in place before a particular building appears. A pool assembled after a notification arrives is already too late, and that timing is the whole argument for a standing pool rather than a campaign per building.",
  },
  {
    n: "3",
    title: "Prepare an acquisition",
    actor: "Housing organisation",
    decides: "The housing organisation decides what to pursue and on what terms.",
    records:
      "A case: the building, the homes, the price, own funds, the amount requested, and an eligibility checklist.",
    body: "Eligibility covers the legal form of the acquirer, the stewardship protection to be recorded on the title, whether sitting residents are party to the plan, and whether the decision window is still open.",
  },
  {
    n: "4",
    title: "Approve and allocate",
    actor: "Community allocation group",
    decides:
      "Tenant groups and housing providers. Tourism contributors have no vote and no say over residents.",
    records:
      "The approval or the refusal with its reason, and the allocation, which can never exceed committed and unallocated capital.",
    body: "A declined case, or one whose window expires, releases any allocation back to the pool and produces no credential. The prototype refuses these transitions rather than hiding them.",
  },
  {
    n: "5",
    title: "Verify the outcome",
    actor: "Independent verifier",
    decides: "The verifier decides whether the evidence supports the claim.",
    records:
      "A verification, and only then an outcome credential naming the homes and the floor area.",
    body: "A timestamped record that a purchase was reported is not evidence that it happened. The verifier is neither the pool nor the housing organisation, and reads the deed, the stewardship clause and the resident agreements.",
  },
];

export default function MechanismPage() {
  const preemption = figure("preemptionRight");

  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-14">
          <h1 className="text-[2.4rem] md:text-[3.2rem] max-w-[20ch]">
            What happens, who decides, and what the software records.
          </h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[60ch]">
            Redirecting value from the market into community-stewarded assets is the plain-language
            version of what this mechanism tries to do. Tourism operators may receive agreed
            interest under a future legally validated instrument. They receive no governance rights
            over residents, no property ownership and no claim on any increase in the value of the
            building.
          </p>
          <div className="mt-12">
            <FlowDiagram />
          </div>
        </div>
      </section>

      <SvSection eyebrow="Five stages" title="The workflow in detail.">
        <div className="grid gap-5">
          {STAGES.map((s) => (
            <div key={s.n} className="sv-card p-6 md:p-7">
              <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="sv-label" style={{ color: "var(--sv-accent)" }}>
                    Stage {s.n} · {s.actor}
                  </p>
                  <h2 className="text-[1.4rem] mt-2">{s.title}</h2>
                  <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">{s.body}</p>
                </div>
                <dl className="grid gap-4 content-start">
                  <div>
                    <dt className="sv-label">Who holds the decision</dt>
                    <dd className="sv-muted text-[0.9rem] mt-1.5 leading-relaxed">{s.decides}</dd>
                  </div>
                  <div>
                    <dt className="sv-label">What is recorded</dt>
                    <dd className="sv-muted text-[0.9rem] mt-1.5 leading-relaxed">{s.records}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>

        <div
          className="sv-card p-6 mt-5"
          style={{ borderColor: "#b4231f", background: "rgb(180 35 31 / 0.04)" }}
        >
          <p className="sv-label" style={{ color: "#b4231f" }}>
            The path that does not end in a home
          </p>
          <p className="sv-muted text-[0.95rem] leading-relaxed mt-3 max-w-[62ch]">
            A case can be declined for unmet conditions, its window can expire, or an acquisition can
            close and then fail verification. In each of those the allocation is released, no
            outcome credential is issued, and the ledger shows capital that was committed and never
            became housing. You can run all three in the walkthrough.
          </p>
          <Link className="sv-btn sv-btn--ghost mt-5" href="/prototype">
            Try the refusals
          </Link>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Barcelona" title="Why the timing is the constraint.">
        {preemption && (
          <div className="sv-card p-6 max-w-3xl">
            <p className="sv-num text-[1.9rem]">{preemption.value}</p>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">{preemption.label}.</p>
            <p className="sv-faint text-[0.8rem] mt-4">
              <a className="underline underline-offset-2" href={preemption.url}>
                {preemption.source}
              </a>
              , {preemption.asof}. {preemption.note}
            </p>
          </div>
        )}
      </SvSection>

      <SvSection
        id="terms"
        eyebrow="Illustrative financing terms"
        title="Prototype parameters, agreed with nobody."
        lede="These numbers exist so the arithmetic in the prototype is consistent. They are not an offer, they have not been validated by a finance or legal partner, and they would change once one is involved."
      >
        <div className="sv-card p-7 max-w-3xl">
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            <Term label="Series reference" value={`${SERIES.ref}, ${SERIES.jurisdiction}`} />
            <Term label="Ticket" value={`${eurc(TICKET_EURC)} euros`} />
            <Term label="Minimum" value={`${CUSTOM_MIN_TICKETS} tickets, no ceiling`} />
            <Term label="Interest to the contributor" value={`${COUPON} a year`} />
            <Term label="Rate to the housing organisation" value={`${LOAN_RATE} a year`} />
            <Term label="Term" value={`${TERM_YEARS} years, principal at maturity`} />
          </dl>

          <hr className="sv-divider my-6" />

          <p className="sv-label mb-3">Illustrative packs</p>
          <ul className="grid gap-2">
            {PACKS.map((p) => (
              <li key={p.id} className="flex flex-wrap justify-between items-baseline gap-3">
                <span className="sv-muted text-[0.92rem]">
                  {p.audience}, {p.tickets} tickets
                </span>
                <span className="sv-num text-[0.95rem]">
                  {eurc(ticketsToEURC(p.tickets))} euros, {eurc(annualCoupon(p.tickets))} a year
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-5 md:grid-cols-2 mt-6 max-w-3xl">
          <div className="sv-card p-6">
            <p className="sv-label">On the 25 basis point difference</p>
            <p className="sv-muted text-[0.92rem] leading-relaxed mt-3">
              The gap between {LOAN_RATE} and {COUPON} is an illustrative spread before operating
              costs, losses and liquidity needs. It is not a funded reserve, it is not documented or
              modelled as first-loss protection, and it guarantees nothing. Earlier copy on this site
              described it as a first-loss buffer, which overstated it.
            </p>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Open design questions</p>
            <p className="sv-muted text-[0.92rem] leading-relaxed mt-3">
              Repayment, how capital is held during the standing phase, the maturity mismatch
              between a five-year instrument and a long-term housing asset, defaults, reserves,
              liquidity, the issuer structure and who may be offered the instrument are all open, and
              need qualified finance and legal partners.
            </p>
          </div>
        </div>

        <div className="sv-card p-7 max-w-3xl mt-6">
          <p className="sv-label mb-4">For context, not comparison</p>
          <table className="sv-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Entry</th>
                <th className="num">Interest</th>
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
                <td className="font-medium">Retorn, illustrative</td>
                <td className="font-medium">{eurc(TICKET_EURC)} euros</td>
                <td className="num font-medium" style={{ color: "var(--sv-accent)" }}>
                  {COUPON}
                </td>
                <td className="num font-medium">{TERM_YEARS} years</td>
              </tr>
            </tbody>
          </table>
          <p className="sv-faint text-[0.82rem] mt-4 leading-relaxed">
            These products differ in risk, security, liquidity, issuer and purpose, so the rates are
            not like for like and a higher number here is not a better deal. The row for Retorn is a
            prototype parameter. Sources: Coop57 issue documentation, and La Borda&apos;s 2017 issue
            dossier.
          </p>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Two phases" title="What comes first, and what comes much later.">
        <div className="grid gap-5 md:grid-cols-2 max-w-4xl">
          <div className="sv-card p-6">
            <p className="sv-label">Phase one</p>
            <h3 className="text-[1.15rem] mt-3">Existing Catalan instruments</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              Participatory financing of the kind Catalan cooperatives already use, through an
              appropriate legally validated issuer, with the co-design of agreements, acquisition
              workflows and public credentials happening alongside. Nothing here requires a token.
            </p>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Phase two</p>
            <h3 className="text-[1.15rem] mt-3">Only if the ground is ready</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              Compliant regulated tokenisation and interoperable financing, explored only if the
              legal and operational arrangements are in place. No claim is made that tokenised
              securities are already compliant, that a stablecoin is required, or that any
              regulatory review has been completed.
            </p>
          </div>
        </div>
      </SvSection>

      <SvFooter />
    </div>
  );
}

function Term({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="sv-label">{label}</dt>
      <dd className="sv-num text-[1.05rem] mt-1.5">{value}</dd>
    </div>
  );
}
