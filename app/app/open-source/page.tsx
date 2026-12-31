import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { retorn } from "@/lib/retorn";

export const metadata: Metadata = {
  title: "Open source and architecture · Retorn",
  description:
    "What each module does today, what it cannot do, where the contracts are, how to run the prototype and its tests, and the engine-agnostic agreement and credential schemas.",
};

const REPO = "https://github.com/komma-systems/tourism-to-housing";

interface Module {
  name: string;
  layer: string;
  state: "Running" | "Simulated" | "Written, not deployed" | "Planned";
  does: string;
  io: string;
  evidence: string;
  limits: string;
  source?: string;
}

const MODULES: Module[] = [
  {
    name: "Guided walkthrough",
    layer: "Application logic",
    state: "Running",
    does: "A deterministic state machine covering commitment, case preparation, approval, allocation, closing, verification and credential issuance, with every refusal carrying a reason.",
    io: "In: a ticket count and a case choice. Out: pool totals, case states, credentials and an ordered log.",
    evidence: "45 assertions in scripts/test-demo.js, covering balance conservation, the approval gate, the verification gate, refusals, expiry and reset.",
    limits:
      "Entirely local to the browser tab. Nothing persists, nothing is shared between visitors, and no part of it touches a contract.",
    source: "app/lib/demo.ts",
  },
  {
    name: "Agreement and credential schemas",
    layer: "Schema",
    state: "Running",
    does: "Draft JSON Schemas for an acquisition case and for a credential, with the issuance rules expressed as schema constraints rather than as prose.",
    io: "In: a candidate record. Out: valid, or the specific rule it breaks.",
    evidence: "10 assertions in scripts/test-schemas.js, including that an outcome credential without a verification is rejected.",
    limits:
      "Draft 0.1, written here and not agreed with any housing organisation. Expected to change through co-design.",
    source: "app/public/schemas",
  },
  {
    name: "Subscription desk",
    layer: "User interface, with chain",
    state: "Running",
    does: "Two paths: registering interest without a wallet, and an opt-in testnet subscription that approves a test token and calls the pool.",
    io: "In: a pack choice, then either contact details or a wallet signature. Out: either a prefilled email or a transaction hash.",
    evidence: "The testnet path signs against the deployed pool at the address listed below.",
    limits:
      "The no-wallet path composes an email in the visitor's own client and stores nothing. The testnet path needs an injected wallet and test EURC.",
    source: "app/components/sv-subscribe.tsx",
  },
  {
    name: "Arc testnet contracts",
    layer: "Contracts",
    state: "Running",
    does: "An ERC-4626 lending pool, a housing commons registry, a non-transferable certificate, an attestation contract and a mock EURC token.",
    io: "In: deposits, registrations and attestations. Out: shares, registry entries and certificates.",
    evidence:
      "Bytecode confirmed present at all five addresses on 30 December 2026 over the Arc testnet RPC. 11 assertions in the pool test suite.",
    limits:
      "A testnet with a mock token. Authority over attestation and registration sits with a single deployer account, which is a real centralisation limit and a governance task, not a design claim.",
    source: "contracts/contracts",
  },
  {
    name: "Subscription register",
    layer: "Contracts",
    state: "Written, not deployed",
    does: "Records a subscription to a series, deposits into the pool with the shares going to the subscriber, mints a non-transferable certificate, and matches drawdowns that happen after a subscription.",
    io: "In: a ticket count and an EURC allowance. Out: a subscription record and a certificate id.",
    evidence: "22 assertions in contracts/scripts/test-register.js, all passing against a local chain.",
    limits:
      "Not deployed, so nothing on the live site reads it. Deliberately not the security itself: it is a register, and the instrument would be issued elsewhere.",
    source: "contracts/contracts/SubscriptionRegister.sol",
  },
  {
    name: "Ledger and credential views",
    layer: "User interface",
    state: "Simulated",
    does: "Shows committed capital, allocated capital, cases and attested outcomes, tagged by where each record comes from.",
    io: "In: the adapter's data contract. Out: tables and credential pages.",
    evidence:
      "The adapter interface is the same shape for mock and live data, so the switch is one export in app/lib/retorn.ts.",
    limits:
      "The site currently serves the mock adapter, so every operator, building and amount in those views is fixed demo data, not a chain read.",
    source: "app/lib/retorn.ts",
  },
  {
    name: "Allocation and verification on chain",
    layer: "Contracts",
    state: "Planned",
    does: "Nothing yet. The approval, allocation and verification workflow exists only in the local walkthrough.",
    io: "Undecided.",
    evidence: "None.",
    limits:
      "Whether any of this should be on chain at all is an open question, and the first year's work is legal and co-design rather than contract writing.",
  },
];

const STATE_COLOUR: Record<Module["state"], string> = {
  Running: "#157a4a",
  Simulated: "#8a6a00",
  "Written, not deployed": "#8a6a00",
  Planned: "#6b7280",
};

export default async function OpenSourcePage() {
  const pool = await retorn.getPool();

  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <h1 className="text-[2.4rem] md:text-[3.2rem] max-w-[20ch]">
            Open source, and specific about what works.
          </h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[60ch]">
            MIT licensed, copyright Clara Gromaches, 2026. The agreement and credential schemas are
            kept independent of any engine so another city can take the parts it needs without
            buying anything or depending on Komma&apos;s private code.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a className="sv-btn sv-btn--accent" href={REPO}>
              Repository
            </a>
            <a className="sv-btn sv-btn--ghost" href={`${REPO}/blob/main/LICENSE`}>
              MIT licence
            </a>
            <a className="sv-btn sv-btn--ghost" href="/schemas/credential-0.1.schema.json">
              Credential schema
            </a>
            <a className="sv-btn sv-btn--ghost" href="/schemas/acquisition-case-0.1.schema.json">
              Acquisition case schema
            </a>
          </div>
        </div>
      </section>

      <SvSection eyebrow="Architecture" title="Six layers, and what sits in each.">
        <div className="sv-card p-6 md:p-7">
          <pre className="sv-arch" aria-label="Architecture diagram, described in the table below">
{`  Browser
  ├── Pages .................. Next.js, static export, no server
  │   ├── /prototype ......... guided walkthrough, local state only
  │   ├── /subscribe ......... interest form, plus opt-in testnet path
  │   └── /ledger /certificate /governance /mechanism
  ├── Application logic
  │   ├── lib/demo.ts ........ the walkthrough's state machine, pure
  │   ├── lib/terms.ts ....... one source for the illustrative terms
  │   └── lib/figures.ts ..... every external number, with its source
  ├── Schema
  │   └── public/schemas ..... acquisition case, credential, draft 0.1
  └── Chain adapter
      ├── lib/retorn.ts ...... data contract, mock implementation (in use)
      └── lib/retorn-live.ts . same contract, reads Arc testnet (ready)

  Arc testnet (chain id 5042002)
  ├── TourismImpactPool ...... ERC-4626 lending pool
  ├── HousingCommonsRegistry . buildings and stewards
  ├── ImpactCertificate ...... non-transferable ERC-721
  ├── ProofOfImpact .......... attestations
  ├── MockEURC ............... test token, six decimals
  └── SubscriptionRegister ... written and tested, NOT deployed`}
          </pre>
        </div>

        <div className="sv-card p-6 md:p-7 mt-5 overflow-x-auto">
          <table className="sv-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Layer</th>
                <th>State</th>
                <th>What it does</th>
                <th>Evidence</th>
                <th>Limits</th>
              </tr>
            </thead>
            <tbody>
              {MODULES.map((m) => (
                <tr key={m.name}>
                  <td className="font-medium">
                    {m.name}
                    {m.source && <span className="sv-faint block text-[0.78rem] mt-1">{m.source}</span>}
                  </td>
                  <td className="sv-muted">{m.layer}</td>
                  <td className="font-medium" style={{ color: STATE_COLOUR[m.state] }}>
                    {m.state}
                  </td>
                  <td className="sv-muted">
                    {m.does}
                    <span className="sv-faint block mt-1">{m.io}</span>
                  </td>
                  <td className="sv-muted">{m.evidence}</td>
                  <td className="sv-muted">{m.limits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Deployed" title="Contracts you can check yourself.">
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
        <p className="sv-faint text-[0.82rem] mt-5 leading-relaxed max-w-[62ch]">
          Two further contracts are deployed and not listed in the application: the mock EURC token
          and the impact certificate. Bytecode was confirmed present at all five addresses over the
          Arc testnet RPC on 30 December 2026. The explorer is{" "}
          <a className="underline underline-offset-2" href="https://testnet.arcscan.app">
            testnet.arcscan.app
          </a>
          .
        </p>
      </SvSection>

      <SvSection eyebrow="Run it" title="Quick start.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sv-card p-6">
            <p className="sv-label mb-3">The site and the walkthrough</p>
            <pre className="sv-arch">
{`git clone ${REPO}
cd tourism-to-housing/app
npm install
npm run dev          # http://localhost:3000
npm run test         # walkthrough + schema tests
npm run lint
npx tsc --noEmit
npm run build        # static export to out/`}
            </pre>
            <p className="sv-muted text-[0.88rem] mt-4 leading-relaxed">
              The walkthrough at <code>/prototype</code> needs no wallet, no key and no network. Open
              it, run the happy path, then try to break the rules.
            </p>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label mb-3">The contracts</p>
            <pre className="sv-arch">
{`cd contracts
npm install
npm run compile
node scripts/test-ganache.js    # pool suite, 11 assertions
node scripts/test-register.js   # register suite, 22 assertions`}
            </pre>
            <p className="sv-muted text-[0.88rem] mt-4 leading-relaxed">
              Deployment scripts take an <code>ARC_RPC_URL</code> and a deployer key from the
              environment. Nothing in the repository holds a key.
            </p>
          </div>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Privacy" title="What is deliberately not published.">
        <div className="grid gap-5 md:grid-cols-2 max-w-4xl">
          <div className="sv-card p-6">
            <p className="sv-label">Off the public record</p>
            <ul className="grid gap-2 mt-4 sv-muted text-[0.93rem]">
              <li>Resident names, household finances and tenancy documents.</li>
              <li>Street addresses. Cases are located by district, because a street plus a home
                count identifies people.</li>
              <li>Deeds, contracts and evidence files. The schema carries a pointer, and the
                pointer resolves through the verifier rather than through the public record.</li>
            </ul>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Why hashing is not a privacy design</p>
            <p className="sv-muted text-[0.93rem] leading-relaxed mt-3">
              A hash of a small, guessable record can be checked against a guess, and metadata about
              when a record appeared leaks on its own. Publishing a hash because the data is hashed
              is not a protection, so the design publishes as little as the claim needs and keeps
              correction and revocation as explicit roles.
            </p>
          </div>
        </div>
      </SvSection>

      <SvSection eyebrow="Why any of this needs software" title="And where it stops.">
        <div className="grid gap-5 md:grid-cols-2 max-w-4xl">
          <div className="sv-card p-6">
            <p className="sv-label">What the technology adds</p>
            <ul className="grid gap-2 mt-4 sv-muted text-[0.93rem]">
              <li>Coordination rules that are written once, inspectable, and the same for everyone.</li>
              <li>Traceability from a commitment to the allocation it funded.</li>
              <li>Claims a third party can check without asking us.</li>
              <li>Reusable parts, so another city does not start from zero.</li>
            </ul>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">What it cannot do</p>
            <ul className="grid gap-2 mt-4 sv-muted text-[0.93rem]">
              <li>It cannot create permanent affordability. A legally enforceable stewardship
                arrangement does that, and software only records it.</li>
              <li>It cannot do due diligence on a building, or stand in for a legal contract.</li>
              <li>It cannot verify the physical world. That is a person, reading evidence.</li>
              <li>It cannot build the relationships that make any of this possible.</li>
            </ul>
          </div>
        </div>
        <Link className="sv-btn sv-btn--ghost mt-8" href="/governance">
          Where authority actually sits today
        </Link>
      </SvSection>

      <SvFooter />
    </div>
  );
}
