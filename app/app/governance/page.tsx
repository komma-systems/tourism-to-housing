import type { Metadata } from "next";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, TERM_YEARS } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Governance · Retorn",
  description: "Who sets the rate, what is published openly, and what is still unresolved.",
};

interface Role {
  who: string;
  decides: string;
  gets: string;
  code: string;
  coded: boolean;
}

const ROLES: Role[] = [
  {
    who: "Tenant groups",
    decides: "Design, eligibility criteria and the principles the allocation runs on.",
    gets: "A say in what counts as an eligible acquisition, and homes held out of the market.",
    code: "Not in code. The eligibility checklist in the walkthrough is a placeholder written by me, not agreed by anyone.",
    coded: false,
  },
  {
    who: "Housing providers",
    decides: "What to pursue, on what terms, and how the building is stewarded afterwards.",
    gets: "Capital available inside the window, at a rate a cooperative can carry.",
    code: "Partly. The registry contract records buildings and stewards. Case preparation is simulated.",
    coded: false,
  },
  {
    who: "Issuer or finance partner",
    decides: "Who may be offered the instrument, and carries the regulated obligations.",
    gets: "Its own fee structure, to be agreed. None of this exists.",
    code: "Not in code, on purpose. The subscription register is deliberately not the security.",
    coded: false,
  },
  {
    who: "Community allocation group",
    decides: "Whether a case is approved, and whether capital is released against it.",
    gets: "Control over where the money goes.",
    code: "In the walkthrough only, as a state machine that refuses allocation without approval. Not on chain.",
    coded: false,
  },
  {
    who: "Independent verifier",
    decides: "Whether the evidence supports the claim that homes were secured.",
    gets: "No financial interest, which is the point of the role.",
    code: "Partly. The attestation contract exists and is deployed. The evidence checklist and the separation of roles are simulated.",
    coded: true,
  },
  {
    who: "Tourism operators",
    decides: "Whether to commit, and nothing else.",
    gets: "Interest under a future validated instrument, and a credential. No ownership, no control over residents, no share of any increase in value.",
    code: "In code. The certificate is non-transferable and carries no claim on any building.",
    coded: true,
  },
  {
    who: "The public",
    decides: "Nothing, and can check everything that is not sensitive.",
    gets: "Inspectable records and verifiable credentials.",
    code: "In code. Every view on this site reads without a wallet, and the contracts are public.",
    coded: true,
  },
];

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

export default async function GovernancePage() {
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

      <SvSection surface eyebrow="Roles" title="Who decides what, and which part is actually built.">
        <div className="sv-card p-7 overflow-x-auto">
          <table className="sv-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Decides</th>
                <th>Receives</th>
                <th>In the prototype</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.who}>
                  <td className="font-medium">{r.who}</td>
                  <td className="sv-muted">{r.decides}</td>
                  <td className="sv-muted">{r.gets}</td>
                  <td className="sv-muted">
                    <span
                      className="font-medium"
                      style={{ color: r.coded ? "#157a4a" : "#8a6a00" }}
                    >
                      {r.coded ? "Implemented" : "Proposed"}.{" "}
                    </span>
                    {r.code}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sv-faint text-[0.85rem] mt-5 max-w-[62ch] leading-relaxed">
          Governance here is a co-design task, not a settled constitution. Every row marked proposed
          is a conversation that has to happen with the people it affects before it becomes a rule.
        </p>
      </SvSection>

      <SvSection
        eyebrow="A limitation worth stating plainly"
        title="Authority in the deployed contracts sits with one account."
      >
        <div className="sv-card p-6 md:p-7 max-w-3xl">
          <p className="sv-muted text-[0.98rem] leading-relaxed">
            The contracts on the Arc testnet give registration and attestation authority to a single
            deployer account, which is mine. Nothing about the current deployment is decentralised,
            and a reviewer should read it as a working prototype rather than as a governance design.
            Moving that authority to a multi-signature arrangement or to an allocation body is a task
            for the pilot, and it is a governance question first and a contract change second.
          </p>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Pilot roadmap, proposed" title="Objectives, not achievements.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Quarter
            q="Q1"
            body="Co-design governance, financing terms, agreements and safeguards with housing organisations and tourism operators. Settle the legal form with counsel."
          />
          <Quarter
            q="Q2"
            body="Integrate the platform with a standalone open agreement schema, allocation workflows and tiered credentials. Test verification and the privacy protections."
          />
          <Quarter
            q="Q3"
            body="Aim to deploy with two housing organisations, engage five tourism businesses and approach three to five contributors, subject to legal and operational readiness."
          />
          <Quarter
            q="Q4"
            body="Aim for one allocation towards a permanently affordable acquisition, record verified outcomes as purchases close, and publish the software, schemas, verification protocol and a replication guide."
          />
        </div>
        <p className="sv-faint text-[0.85rem] mt-6 max-w-[62ch] leading-relaxed">
          These are objectives for a year of work that is not funded and not guaranteed. Grant
          resources, if any, would fund research, co-design and evaluation. Capital for acquisitions
          comes from contributors and existing housing-finance channels, never from a grant.
        </p>

        <div className="sv-card p-6 mt-8 max-w-3xl">
          <p className="sv-label mb-4">How the work would be judged</p>
          <ul className="grid gap-2 sv-muted text-[0.93rem]">
            <li>Time to coordinate a decision, from notification to a recorded approval.</li>
            <li>Time to mobilise capital, from approval to funds available.</li>
            <li>Committed capital against allocated capital.</li>
            <li>Number of contributing operators, and how many renew.</li>
            <li>Acquisition outcomes independently verified, with homes and floor area.</li>
            <li>Reusable open outputs: schemas, protocol, replication guide, and who has used them.</li>
          </ul>
        </div>
      </SvSection>

      <SvSection eyebrow="Open licence" title="What gets published.">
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

      <SvSection surface eyebrow="Unresolved" title="What is still open.">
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

      <SvSection eyebrow="Who built this" title="Clara Gromaches.">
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

function Quarter({ q, body }: { q: string; body: string }) {
  return (
    <div className="sv-card p-6">
      <p className="sv-num text-[1.1rem]" style={{ color: "var(--sv-accent)" }}>
        {q}
      </p>
      <p className="sv-muted text-[0.93rem] leading-relaxed mt-3">{body}</p>
    </div>
  );
}
